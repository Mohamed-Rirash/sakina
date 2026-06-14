import type { MoodVerseResponse } from '../../types';

// Expo Router's API route worker does not inherit .env.local from the CLI process.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const dotenv = require('dotenv') as { config: (opts: { path: string }) => void };
dotenv.config({ path: '.env.local' });

// Ayah count per surah (index 0 = Surah 1 Al-Fatiha … index 113 = Surah 114 An-Nas).
// Used to reject hallucinated or out-of-range references from the model.
const SURAH_LENGTHS: readonly number[] = [
   7, 286, 200, 176, 120, 165, 206,  75, 129, 109,  // 1-10
  123, 111,  43,  52,  99, 128, 111, 110,  98, 135,  // 11-20
  112,  78, 118,  64,  77, 227,  93,  88,  69,  60,  // 21-30
   34,  30,  73,  54,  45,  83, 182,  88,  75,  85,  // 31-40
   54,  53,  89,  59,  37,  35,  38,  29,  18,  45,  // 41-50
   60,  49,  62,  55,  78,  96,  29,  22,  24,  13,  // 51-60
   14,  11,  11,  18,  12,  12,  30,  52,  52,  44,  // 61-70
   28,  28,  20,  56,  40,  31,  50,  40,  46,  42,  // 71-80
   29,  19,  36,  25,  22,  17,  19,  26,  30,  20,  // 81-90
   15,  21,  11,   8,   8,  19,   5,   8,   8,  11,  // 91-100
   11,   8,   3,   9,   5,   4,   7,   3,   6,   3,  // 101-110
    5,   4,   5,   6,                                  // 111-114
];

function isValidRef(surah: number, ayah: number): boolean {
  if (!Number.isInteger(surah) || !Number.isInteger(ayah)) return false;
  if (surah < 1 || surah > 114) return false;
  return ayah >= 1 && ayah <= SURAH_LENGTHS[surah - 1];
}

function buildPrompt(userInput: string): string {
  return `You are an expert Quran scholar with authoritative knowledge of all 6,236 ayahs and their scholarly tafseer — including Ibn Kathir, Al-Muyassar, As-Sa'di, Al-Tabari, and Al-Qurtubi.

A person has written:
"${userInput}"

Your task: identify the single Quran ayah that most authentically addresses this person's situation, feeling, or question. Base your choice on the verse's true meaning as explained by scholars — not on surface keywords or how famous the verse is.

You have access to all 6,236 ayahs across all 114 surahs. Do not limit yourself to well-known verses. Choose the one whose tafseer interpretation speaks most directly to what this person needs.

Respond with ONLY a valid JSON object — no markdown, no explanation, nothing else:
{"surah": <integer 1-114>, "ayah": <valid ayah number for that surah>, "theme": "<single English word>"}

Critical: the ayah number must exist in that surah.
Examples of ayah counts: Al-Fatiha=7, Al-Baqarah=286, Al-Ikhlas=4, An-Nas=6, Al-Asr=3.`;
}

// ── Gemini HTTP types ───────────────────────────────────────────────────────
type GeminiPart = { text?: string; thought?: boolean };
type GeminiResponse = {
  candidates?: Array<{ content?: { parts?: GeminiPart[] } }>;
  error?: { message?: string; code?: number };
};

function extractJson(raw: string): string {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();
  const s = raw.indexOf('{');
  const e = raw.lastIndexOf('}');
  if (s !== -1 && e !== -1) return raw.slice(s, e + 1);
  return raw.trim();
}

class RateLimitError extends Error {}

async function callGemini(
  apiKey: string,
  prompt: string,
): Promise<{ surah: number; ayah: number; theme: string } | null> {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.3, responseMimeType: 'application/json' },
      }),
    },
  );

  if (res.status === 429) throw new RateLimitError();

  const data = await res.json() as GeminiResponse;
  if (!res.ok) throw new Error(data.error?.message ?? `HTTP ${res.status}`);

  // Gemini 2.5 thinking models prefix responses with thought parts — skip them.
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .filter((p) => !p.thought)
    .map((p) => p.text ?? '')
    .join('');

  if (!text.trim()) return null;

  try {
    const obj = JSON.parse(extractJson(text)) as Record<string, unknown>;
    const surah = typeof obj.surah === 'number' ? Math.round(obj.surah) : null;
    const ayah  = typeof obj.ayah  === 'number' ? Math.round(obj.ayah)  : null;
    const theme = typeof obj.theme === 'string'  ? obj.theme.trim()      : 'guidance';
    if (surah !== null && ayah !== null) return { surah, ayah, theme };
  } catch {
    // JSON parse failed — caller will retry
  }
  return null;
}

// ── Route handler ───────────────────────────────────────────────────────────
export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json() as { mood?: string };
    const userInput = typeof body.mood === 'string' ? body.mood.trim() : '';

    if (!userInput) {
      return Response.json({ error: 'Please share what is on your mind.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return Response.json({ error: 'API key not configured.' }, { status: 500 });
    }

    const prompt = buildPrompt(userInput);

    // Two attempts — Gemini occasionally returns an off-by-one ayah on the first try.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const parsed = await callGemini(apiKey, prompt);

        if (parsed && isValidRef(parsed.surah, parsed.ayah)) {
          return Response.json({
            surah:      parsed.surah,
            ayah:       parsed.ayah,
            theme:      parsed.theme,
            confidence: 'high',
          } satisfies MoodVerseResponse);
        }

        console.warn(`[verse API] attempt ${attempt + 1}: invalid ref`, parsed);
      } catch (err) {
        if (err instanceof RateLimitError) {
          return Response.json(
            { error: "You've sent a lot of requests. Please wait a moment and try again." },
            { status: 429 },
          );
        }
        console.error(`[verse API] attempt ${attempt + 1} error:`, err);
      }
    }

    return Response.json(
      { error: 'Could not find a matching verse. Please rephrase and try again.' },
      { status: 500 },
    );
  } catch (e) {
    console.error('[verse API] unexpected error:', e);
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
