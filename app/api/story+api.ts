// eslint-disable-next-line @typescript-eslint/no-require-imports
const dotenv = require('dotenv') as { config: (opts: { path: string }) => void };
dotenv.config({ path: '.env.local' });

type RequestBody = {
  id?: string;
  title?: string;
  titleArabic?: string;
  category?: string;
  surahRef?: string;
  relatedVerses?: Array<{ surah: number; ayah: number; note: string }>;
};

type GeneratedContent = {
  narrative: string;
  lessons: string[];
};

type GeminiPart = { text?: string; thought?: boolean };
type GeminiResponse = {
  candidates?: Array<{ content?: { parts?: GeminiPart[] } }>;
  error?: { message?: string; code?: number };
};

function buildPrompt(body: RequestBody): string {
  const versesHint = (body.relatedVerses ?? [])
    .map((v) => `  • ${v.surah}:${v.ayah} — ${v.note}`)
    .join('\n');

  return `You are an expert Islamic scholar and educator with deep knowledge of the Quran, authentic hadith, and classical tafseer (Ibn Kathir, Al-Muyassar, As-Sa'di, Al-Tabari, Al-Qurtubi).

Write a Quranic reflection for the following entry in a Muslim learning app:

Title: ${body.title ?? ''}
Arabic: ${body.titleArabic ?? ''}
Category: ${body.category ?? ''} (prophet / lesson / nation)
Quranic Reference: ${body.surahRef ?? ''}
Key verses to draw from:
${versesHint || '  (use the most relevant Quranic ayahs for this topic)'}

Respond with ONLY a valid JSON object — no markdown, no extra text:
{
  "narrative": "<3 to 4 concise paragraphs, 160–220 words total. Must be rooted in authentic Quranic accounts and scholarly tafseer. Reference specific surah and ayah numbers (e.g., Surah 12:87) where they add meaning. Written in a reflective, spiritually engaging style accessible to a modern Muslim reader. No bullet points in the narrative — prose only.>",
  "lessons": [
    "<Lesson 1 — 15–25 words, practical and applicable to daily Muslim life>",
    "<Lesson 2>",
    "<Lesson 3>",
    "<Lesson 4>"
  ]
}

Rules:
- Strictly Quran and authenticated scholarly sources only — no cultural folklore
- The narrative must be continuous prose, not bullet points or lists
- Each lesson should be a complete, standalone sentence a reader can memorise
- No markdown formatting inside the JSON strings (no **, no #, no -)`;
}

function extractJson(raw: string): string {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) return fenced[1].trim();
  const s = raw.indexOf('{');
  const e = raw.lastIndexOf('}');
  if (s !== -1 && e !== -1) return raw.slice(s, e + 1);
  return raw.trim();
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = await request.json() as RequestBody;

    if (!body.title || !body.category) {
      return Response.json({ error: 'Story metadata required.' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return Response.json({ error: 'API key not configured.' }, { status: 500 });
    }

    const prompt = buildPrompt(body);

    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.5, responseMimeType: 'application/json' },
        }),
      },
    );

    if (geminiRes.status === 429) {
      return Response.json(
        { error: 'Too many requests. Please wait a moment.' },
        { status: 429 },
      );
    }

    const data = await geminiRes.json() as GeminiResponse;
    if (!geminiRes.ok) {
      const msg = data.error?.message ?? `HTTP ${geminiRes.status}`;
      console.error('[story API] Gemini error:', msg);
      return Response.json({ error: `AI error: ${msg}` }, { status: 502 });
    }

    const parts = data.candidates?.[0]?.content?.parts ?? [];
    const text = parts
      .filter((p) => !p.thought)
      .map((p) => p.text ?? '')
      .join('');

    if (!text.trim()) {
      return Response.json({ error: 'No content generated.' }, { status: 500 });
    }

    let content: GeneratedContent;
    try {
      content = JSON.parse(extractJson(text)) as GeneratedContent;
    } catch {
      console.error('[story API] JSON parse failed:', text);
      return Response.json({ error: 'Content generation failed. Please try again.' }, { status: 500 });
    }

    if (typeof content.narrative !== 'string' || !Array.isArray(content.lessons)) {
      return Response.json({ error: 'Unexpected content format.' }, { status: 500 });
    }

    return Response.json(content);
  } catch (e) {
    console.error('[story API] unexpected error:', e);
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
