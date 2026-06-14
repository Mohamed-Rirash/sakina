// Narrative and lessons are AI-generated on demand via /api/story and cached locally.
// This file contains only the browse-time metadata needed for cards + the featured verse
// reference used to load the live ayah from alquran.cloud.

export type StoryCategory = 'prophet' | 'lesson' | 'nation';

export type StoryRelatedVerse = {
  surah: number;
  ayah: number;
  note: string;
};

export type Story = {
  id: string;
  title: string;
  titleArabic: string;
  category: StoryCategory;
  surahRef: string;
  teaser: string;
  featuredVerse: { surah: number; ayah: number };
  relatedVerses: StoryRelatedVerse[];
};

export const STORIES: Story[] = [

  // ── PROPHETS ──────────────────────────────────────────────────────────────

  {
    id: 'adam',
    title: 'Prophet Adam',
    titleArabic: 'آدَمُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 7, 15, 17, 20, 38',
    teaser: 'Created from clay, breathed into with the divine spirit, and taught the names of all things — Adam\'s story is the Quran\'s first lesson in human dignity, free will, and the mercy that follows sincere repentance.',
    featuredVerse: { surah: 2, ayah: 37 },
    relatedVerses: [
      { surah: 2, ayah: 30, note: 'Allah announces the creation of a vicegerent on earth' },
      { surah: 7, ayah: 23, note: 'Adam and Hawwa\'s prayer after the fall' },
      { surah: 20, ayah: 115, note: 'Adam forgot — and We found in him no firm resolve' },
    ],
  },

  {
    id: 'idris',
    title: 'Prophet Idris',
    titleArabic: 'إِدْرِيسُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 19, 21',
    teaser: 'Mentioned twice in the Quran among the truthful and patient, Idris was raised by Allah to a high station — a reminder that sincere devotion elevates a person beyond what any worldly measure can reach.',
    featuredVerse: { surah: 19, ayah: 57 },
    relatedVerses: [
      { surah: 19, ayah: 56, note: 'Idris was a man of truth and a prophet' },
      { surah: 21, ayah: 85, note: 'Idris counted among the patient and righteous' },
      { surah: 21, ayah: 86, note: 'We admitted them into Our mercy' },
    ],
  },

  {
    id: 'nuh',
    title: 'Prophet Nuh',
    titleArabic: 'نُوحٌ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 7, 10, 11, 23, 26, 71',
    teaser: 'For 950 years Nuh called his people to monotheism and built an ark while being mocked. When the flood came, only the believers were saved — the most patient prophetic mission in the history of revelation.',
    featuredVerse: { surah: 71, ayah: 10 },
    relatedVerses: [
      { surah: 7, ayah: 59, note: 'Nuh\'s opening call: worship Allah alone' },
      { surah: 11, ayah: 36, note: 'No one else will believe — so grieve not' },
      { surah: 71, ayah: 26, note: 'Nuh\'s supplication against the disbelievers' },
    ],
  },

  {
    id: 'hud',
    title: 'Prophet Hud',
    titleArabic: 'هُودٌ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 7, 11, 26, 46',
    teaser: 'Sent to the mighty people of Aad — who boasted of their towers and power — Hud\'s call to humility and monotheism was rejected until a devastating wind erased everything they had built in seven nights and eight days.',
    featuredVerse: { surah: 11, ayah: 88 },
    relatedVerses: [
      { surah: 7, ayah: 65, note: 'Hud\'s opening call to his people' },
      { surah: 46, ayah: 24, note: 'The cloud of punishment mistaken for rain' },
      { surah: 69, ayah: 7, note: 'The wind that destroyed Aad described' },
    ],
  },

  {
    id: 'salih',
    title: 'Prophet Salih',
    titleArabic: 'صَالِحٌ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 7, 11, 26, 27, 91',
    teaser: 'Given a miraculous she-camel as a divine sign for the people of Thamud and commanded not to harm her — she was killed within days of her appearance, and judgment fell within three days. A warning about the finality of ignoring divine signs.',
    featuredVerse: { surah: 91, ayah: 13 },
    relatedVerses: [
      { surah: 7, ayah: 73, note: 'The she-camel as a sign — let her eat freely' },
      { surah: 11, ayah: 65, note: 'Three days remain after the hamstringing' },
      { surah: 91, ayah: 14, note: 'They denied him — and destruction came' },
    ],
  },

  {
    id: 'ibrahim',
    title: 'Prophet Ibrahim',
    titleArabic: 'إِبْرَاهِيمُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 6, 14, 21, 37',
    teaser: 'One man against an entire civilisation of idol-worshippers, thrown into fire for his convictions, asked to sacrifice his son in obedience — Ibrahim\'s life is the Quran\'s definition of islam: complete and trusting surrender to Allah.',
    featuredVerse: { surah: 21, ayah: 69 },
    relatedVerses: [
      { surah: 2, ayah: 131, note: 'Ibrahim submits entirely to the Lord of the worlds' },
      { surah: 37, ayah: 102, note: 'Ismail\'s willing response to the sacrifice command' },
      { surah: 14, ayah: 37, note: 'Ibrahim\'s dua for the sacred valley of Makkah' },
    ],
  },

  {
    id: 'lut',
    title: 'Prophet Lut',
    titleArabic: 'لُوطٌ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 7, 11, 15, 21, 26, 29',
    teaser: 'A righteous prophet surrounded by a society in moral collapse — Lut warned for years and was dismissed as irrelevant. When the angels arrived, divine protection came for the believers and the earth swallowed what it could no longer carry.',
    featuredVerse: { surah: 11, ayah: 81 },
    relatedVerses: [
      { surah: 7, ayah: 80, note: 'Lut\'s address to his people' },
      { surah: 29, ayah: 29, note: 'Lut\'s prayer: help me against the corrupters' },
      { surah: 51, ayah: 35, note: 'The believers were taken out before punishment' },
    ],
  },

  {
    id: 'ismail',
    title: 'Prophet Ismail',
    titleArabic: 'إِسْمَاعِيلُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 14, 19, 21, 37',
    teaser: 'Left as an infant in a barren valley with only his mother\'s trust in Allah — then grown to become the young man who willingly offered himself in his father\'s dream command. Ismail is the Quran\'s model of absolute surrender from first breath to final test.',
    featuredVerse: { surah: 37, ayah: 102 },
    relatedVerses: [
      { surah: 14, ayah: 37, note: 'Ibrahim settled his family in the uncultivated valley' },
      { surah: 37, ayah: 107, note: 'The great sacrifice — Allah sent a ram in his place' },
      { surah: 2, ayah: 127, note: 'Ibrahim and Ismail raise the foundations of the Kaaba' },
    ],
  },

  {
    id: 'ishaq',
    title: 'Prophet Ishaq',
    titleArabic: 'إِسْحَاقُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 6, 11, 19, 21, 29, 37',
    teaser: 'Given to Ibrahim and his elderly wife Sarah as a miracle after a lifetime of waiting — when an angel delivered the news, she laughed in disbelief. Ishaq\'s birth is the Quran\'s testimony that nothing is impossible when Allah decrees it.',
    featuredVerse: { surah: 11, ayah: 71 },
    relatedVerses: [
      { surah: 51, ayah: 28, note: 'The angels deliver the good news — Ibrahim felt fear' },
      { surah: 37, ayah: 112, note: 'A prophet from the righteous given as glad tidings' },
      { surah: 21, ayah: 72, note: 'Both Ishaq and Yaqub given as gifts — all made righteous' },
    ],
  },

  {
    id: 'yaqub',
    title: 'Prophet Ya\'qub',
    titleArabic: 'يَعْقُوبُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 6, 11, 12, 19, 21',
    teaser: 'Father of Yusuf and eleven other sons, Ya\'qub navigated betrayal, grief, and decades of separation with one response: "Beautiful patience." His certainty that Allah would reunite what had been torn apart is a masterclass in holding hope.',
    featuredVerse: { surah: 12, ayah: 86 },
    relatedVerses: [
      { surah: 12, ayah: 83, note: 'Beautiful patience is most fitting for me' },
      { surah: 12, ayah: 87, note: 'Do not despair of Allah\'s mercy — Ya\'qub\'s instruction' },
      { surah: 12, ayah: 96, note: 'Ya\'qub smells Yusuf before the caravan arrives' },
    ],
  },

  {
    id: 'yusuf',
    title: 'Prophet Yusuf',
    titleArabic: 'يُوسُفُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surah 12 — Yusuf',
    teaser: 'Cast into a well by his brothers, sold into slavery, and imprisoned falsely — yet Yusuf\'s unshaken trust in Allah transformed every betrayal into a step toward divine purpose. Allah calls this "the best of stories."',
    featuredVerse: { surah: 12, ayah: 87 },
    relatedVerses: [
      { surah: 12, ayah: 3, note: '"We narrate to you the best of stories"' },
      { surah: 12, ayah: 18, note: 'Ya\'qub: "Beautiful patience is most fitting"' },
      { surah: 12, ayah: 101, note: 'Yusuf\'s final prayer of gratitude and surrender' },
    ],
  },

  {
    id: 'shuayb',
    title: 'Prophet Shu\'ayb',
    titleArabic: 'شُعَيْبٌ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 7, 11, 26, 29',
    teaser: 'Sent to a people of merchants who cheated in trade and weights, Shu\'ayb\'s message was radical: economic justice is inseparable from worship. How you deal in business is a form of obedience — or disobedience — to Allah.',
    featuredVerse: { surah: 7, ayah: 85 },
    relatedVerses: [
      { surah: 11, ayah: 84, note: 'Do not defraud people of their due' },
      { surah: 26, ayah: 183, note: 'Do not deprive people of their rights' },
      { surah: 11, ayah: 87, note: 'Does your prayer command you to abandon what our fathers worshipped?' },
    ],
  },

  {
    id: 'dhul-kifl',
    title: 'Dhul-Kifl',
    titleArabic: 'ذُو الْكِفْلِ',
    category: 'prophet',
    surahRef: 'Surahs 21, 38',
    teaser: 'Counted among the patient and righteous in the Quran, Dhul-Kifl\'s name means "the one of the pledge." His story is a reminder that quietly fulfilling your commitments — without recognition or fanfare — is itself an act of worship Allah acknowledges.',
    featuredVerse: { surah: 21, ayah: 86 },
    relatedVerses: [
      { surah: 21, ayah: 85, note: 'Dhul-Kifl listed among the patient' },
      { surah: 38, ayah: 48, note: 'Remember Ismail, Elisha, and Dhul-Kifl — all good' },
      { surah: 21, ayah: 90, note: 'Those who hasten in good and call in hope and fear' },
    ],
  },

  {
    id: 'ayyub',
    title: 'Prophet Ayyub',
    titleArabic: 'أَيُّوبُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 21, 38',
    teaser: 'Stripped of health, wealth, and family for years, Ayyub never complained to any human — only to his Creator. His story is the Quran\'s deepest teaching on what patience truly looks like when prolonged suffering does not move the heart away from Allah.',
    featuredVerse: { surah: 21, ayah: 83 },
    relatedVerses: [
      { surah: 21, ayah: 84, note: 'Allah responded — removed affliction and restored all' },
      { surah: 38, ayah: 41, note: 'Ayyub: adversity has touched me' },
      { surah: 39, ayah: 10, note: 'The patient are rewarded without limit' },
    ],
  },

  {
    id: 'harun',
    title: 'Prophet Harun',
    titleArabic: 'هَارُونُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 4, 7, 19, 20, 21, 23, 26, 28, 37',
    teaser: 'Granted to Musa as a companion and helper at the burning bush, Harun shows that every mission needs a partner. His gentle handling of the golden calf crisis reveals how a leader speaks truth without losing the people he is trying to guide.',
    featuredVerse: { surah: 20, ayah: 30 },
    relatedVerses: [
      { surah: 20, ayah: 25, note: 'Musa\'s dua for ease and a helper from his family' },
      { surah: 7, ayah: 150, note: 'Harun speaks gently to Musa in the golden calf moment' },
      { surah: 37, ayah: 120, note: 'Peace upon Musa and Harun together' },
    ],
  },

  {
    id: 'musa',
    title: 'Prophet Musa',
    titleArabic: 'مُوسَى عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 7, 20, 26, 28',
    teaser: 'From a basket in the Nile to confronting Pharaoh with only a staff and a brother — Musa\'s life shows that Allah places you exactly where you are needed, even inside the enemy\'s palace, and provides the means when the mission is His.',
    featuredVerse: { surah: 20, ayah: 46 },
    relatedVerses: [
      { surah: 28, ayah: 7, note: 'The command to Musa\'s mother — cast him in the Nile' },
      { surah: 20, ayah: 14, note: 'Allah speaks to Musa at the burning bush' },
      { surah: 26, ayah: 62, note: '"My Lord is with me — He will guide me"' },
    ],
  },

  {
    id: 'dawud',
    title: 'Prophet Dawud',
    titleArabic: 'دَاوُودُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 4, 6, 17, 21, 27, 34, 38',
    teaser: 'A shepherd boy who felled a giant with a stone, a king who judged with wisdom, and a prophet given the Psalms — Dawud\'s life spans extremes. But the Quran remembers him most for the moment he erred and immediately fell in prostration to repent.',
    featuredVerse: { surah: 38, ayah: 24 },
    relatedVerses: [
      { surah: 2, ayah: 251, note: 'Dawud killed Jalut — Allah gave him kingdom and wisdom' },
      { surah: 21, ayah: 79, note: 'Mountains and birds glorified with Dawud' },
      { surah: 34, ayah: 10, note: 'O mountains and birds — echo his praise' },
    ],
  },

  {
    id: 'sulaiman',
    title: 'Prophet Sulaiman',
    titleArabic: 'سُلَيْمَانُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 4, 6, 21, 27, 34, 38',
    teaser: 'Given authority over winds, jinn, and animals — engaged in diplomacy with the Queen of Sheba — yet Sulaiman\'s defining Quranic moment is a single sentence of gratitude when confronted with a miracle. Power without shukr is nothing; shukr in power is everything.',
    featuredVerse: { surah: 27, ayah: 40 },
    relatedVerses: [
      { surah: 21, ayah: 81, note: 'The wind subjugated to Sulaiman\'s command' },
      { surah: 27, ayah: 19, note: 'Sulaiman smiles at the ant — and asks for grateful service' },
      { surah: 38, ayah: 35, note: 'Sulaiman\'s prayer: grant me a kingdom unlike any other' },
    ],
  },

  {
    id: 'ilyas',
    title: 'Prophet Ilyas',
    titleArabic: 'إِلْيَاسُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 6, 37',
    teaser: 'Sent to a people who worshipped the idol Baal and refused his call — Ilyas\'s story in the Quran is brief but his conclusion is eternal: those who call sincerely to truth and are rejected are still greeted by Allah with peace and a legacy that endures.',
    featuredVerse: { surah: 37, ayah: 130 },
    relatedVerses: [
      { surah: 37, ayah: 123, note: 'Ilyas sent as a messenger — counted as the faithful' },
      { surah: 37, ayah: 128, note: 'The sincere servants of Allah are preserved' },
      { surah: 6, ayah: 85, note: 'Ilyas listed among the guided righteous prophets' },
    ],
  },

  {
    id: 'zakariyya',
    title: 'Prophet Zakariyya',
    titleArabic: 'زَكَرِيَّا عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 3, 6, 19, 21',
    teaser: 'An elderly prophet with a barren wife who whispered a private prayer in weakness, acknowledging his limitations while refusing to give up on dua. The response came as a son named Yahya — proof that no door is closed until Allah closes it.',
    featuredVerse: { surah: 19, ayah: 4 },
    relatedVerses: [
      { surah: 3, ayah: 38, note: 'Zakariyya calls upon his Lord after seeing Maryam\'s provision' },
      { surah: 19, ayah: 7, note: 'We give you glad tidings of a boy named Yahya' },
      { surah: 21, ayah: 89, note: 'He called: do not leave me without an heir' },
    ],
  },

  {
    id: 'yahya',
    title: 'Prophet Yahya',
    titleArabic: 'يَحْيَى عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 3, 6, 19, 21',
    teaser: 'Born to elderly parents as a miracle, given wisdom from childhood, and named by Allah Himself before birth — Yahya\'s entire life was shaped by taqwa. He was granted peace on the day he was born, the day he will die, and the day he will be raised again.',
    featuredVerse: { surah: 19, ayah: 13 },
    relatedVerses: [
      { surah: 19, ayah: 7, note: 'Allah names him Yahya — a name given to none before' },
      { surah: 19, ayah: 12, note: 'O Yahya, hold firmly to the scripture' },
      { surah: 19, ayah: 15, note: 'Peace on him the day he was born and the day he rises' },
    ],
  },

  {
    id: 'yunus',
    title: 'Prophet Yunus',
    titleArabic: 'يُونُسُ عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 10, 21, 37, 68',
    teaser: 'Swallowed by a whale in three layers of darkness — inside the whale, beneath the sea, in the dark of night — Yunus called out in 14 words of submission, and was released. The most powerful dua in the Quran came from the darkest place imaginable.',
    featuredVerse: { surah: 21, ayah: 87 },
    relatedVerses: [
      { surah: 21, ayah: 88, note: 'Allah responds: We delivered him from distress' },
      { surah: 37, ayah: 143, note: 'Tasbih was what saved him — not his status' },
      { surah: 10, ayah: 98, note: 'His people believed as a nation and were saved' },
    ],
  },

  {
    id: 'isa',
    title: 'Prophet Isa',
    titleArabic: 'عِيسَى عَلَيْهِ السَّلَامُ',
    category: 'prophet',
    surahRef: 'Surahs 2, 3, 4, 5, 19, 21, 43, 61',
    teaser: 'Born without a father, speaking from the cradle, healing the blind and raising the dead — yet Isa\'s greatest Quranic miracle is his declaration on the Day of Judgment: "I never told them anything except what You commanded me." Pure servitude.',
    featuredVerse: { surah: 3, ayah: 55 },
    relatedVerses: [
      { surah: 19, ayah: 30, note: 'Isa speaks from the cradle to defend his mother' },
      { surah: 5, ayah: 110, note: 'The miracles granted to Isa listed by Allah' },
      { surah: 5, ayah: 116, note: 'Did you tell people to worship you? — Isa\'s response' },
    ],
  },

  {
    id: 'muhammad-duha',
    title: 'The Comfort of the Prophet',
    titleArabic: 'مَا وَدَّعَكَ رَبُّكَ',
    category: 'prophet',
    surahRef: 'Surahs 93, 94',
    teaser: 'In the Prophet\'s darkest year — after Khadija and Abu Talib passed — revelation paused. Allah broke the silence with the most tender words in the Quran: "Your Lord has not abandoned you, nor does He detest you." A divine embrace in the moment of deepest loneliness.',
    featuredVerse: { surah: 93, ayah: 3 },
    relatedVerses: [
      { surah: 93, ayah: 6, note: 'Did He not find you orphaned and give shelter?' },
      { surah: 94, ayah: 1, note: 'Did We not expand for you your chest?' },
      { surah: 94, ayah: 5, note: 'Indeed with hardship will be ease' },
    ],
  },

  // ── NATIONS & EVENTS ──────────────────────────────────────────────────────

  {
    id: 'kahf',
    title: 'People of the Cave',
    titleArabic: 'أَصْحَابُ الْكَهْفِ',
    category: 'nation',
    surahRef: 'Surah 18 — Al-Kahf',
    teaser: 'A small group of believing youth fled a society of idol-worship and took refuge in a cave — and Allah honoured their sincerity by causing them to sleep for 309 years as a sign to the world. A timeless story of faith when the world around you denies.',
    featuredVerse: { surah: 18, ayah: 10 },
    relatedVerses: [
      { surah: 18, ayah: 13, note: 'Young men with firm hearts who stood in faith' },
      { surah: 18, ayah: 16, note: 'Flee to the cave — Allah will spread mercy for you' },
      { surah: 18, ayah: 21, note: 'Their story revealed as a sign of resurrection' },
    ],
  },

  {
    id: 'maryam',
    title: 'Maryam — The Chosen One',
    titleArabic: 'مَرْيَمُ عَلَيْهَا السَّلَامُ',
    category: 'nation',
    surahRef: 'Surahs 3, 19, 21',
    teaser: 'The only woman named in the Quran — chosen above all women of the world, tested with the impossible alone, and provided for from the earth beneath her feet. Her story is about what happens when purity meets the hardest possible test.',
    featuredVerse: { surah: 19, ayah: 24 },
    relatedVerses: [
      { surah: 3, ayah: 42, note: 'Maryam chosen and purified above all women of the worlds' },
      { surah: 19, ayah: 16, note: 'She withdrew from her family to an eastern place' },
      { surah: 19, ayah: 30, note: 'Isa speaks from the cradle to defend his mother' },
    ],
  },

  {
    id: 'aad',
    title: 'The People of Aad',
    titleArabic: 'قَوْمُ عَادٍ',
    category: 'nation',
    surahRef: 'Surahs 7, 11, 26, 41, 46, 69, 89',
    teaser: 'The most powerful nation of their time — massive in stature, builders of immense pillars, arrogant in their might. When they rejected Prophet Hud and mocked the message of monotheism, a furious wind was sent for seven nights and eight days until nothing remained.',
    featuredVerse: { surah: 89, ayah: 8 },
    relatedVerses: [
      { surah: 7, ayah: 65, note: 'Hud\'s call to his people Aad' },
      { surah: 69, ayah: 7, note: 'The destructive wind raged for seven nights' },
      { surah: 89, ayah: 6, note: 'Have you not seen what your Lord did to Aad?' },
    ],
  },

  {
    id: 'thamud',
    title: 'The People of Thamud',
    titleArabic: 'قَوْمُ ثَمُودَ',
    category: 'nation',
    surahRef: 'Surahs 7, 9, 11, 26, 27, 41, 51, 69, 91',
    teaser: 'Given a miraculous she-camel as a divine sign and commanded only to let her graze freely — they killed her within days. Their story is the Quran\'s most precise warning: when a people collectively defy a clear sign of Allah, judgment can arrive within three days.',
    featuredVerse: { surah: 91, ayah: 14 },
    relatedVerses: [
      { surah: 7, ayah: 73, note: 'The she-camel as a sign — leave her to graze' },
      { surah: 11, ayah: 65, note: 'Three days\' provision — then punishment arrives' },
      { surah: 69, ayah: 5, note: 'Thamud destroyed by the thunderous blast' },
    ],
  },

  {
    id: 'lut-people',
    title: 'The People of Lut',
    titleArabic: 'قَوْمُ لُوطٍ',
    category: 'nation',
    surahRef: 'Surahs 7, 11, 15, 21, 26, 27, 29, 51',
    teaser: 'A society that normalised what Allah had prohibited — and when the angels arrived as guests of Lut, the people\'s reaction sealed their fate. Their destruction came when the earth was turned upside down. A society that collectively rejects moral guidance faces collective consequence.',
    featuredVerse: { surah: 51, ayah: 33 },
    relatedVerses: [
      { surah: 7, ayah: 80, note: 'Lut\'s address to his people' },
      { surah: 11, ayah: 82, note: 'The city turned upside down — stones of clay rained' },
      { surah: 15, ayah: 67, note: 'The inhabitants of the city came rejoicing at the guests' },
    ],
  },

  {
    id: 'dhul-qarnayn',
    title: 'Dhul-Qarnayn',
    titleArabic: 'ذُو الْقَرْنَيْنِ',
    category: 'nation',
    surahRef: 'Surah 18 — Al-Kahf',
    teaser: 'A powerful king given knowledge and means by Allah who traveled east and west — and everywhere he found oppressed people, he used his power to serve, not to exploit. His response to absolute power: "This is a mercy from my Lord."',
    featuredVerse: { surah: 18, ayah: 98 },
    relatedVerses: [
      { surah: 18, ayah: 84, note: 'Allah established him and gave him a path to everything' },
      { surah: 18, ayah: 86, note: 'He reached the setting of the sun' },
      { surah: 18, ayah: 95, note: 'He built the barrier between Gog and Magog' },
    ],
  },

  {
    id: 'bilqis',
    title: 'Queen of Sheba',
    titleArabic: 'مَلِكَةُ سَبَإٍ',
    category: 'nation',
    surahRef: 'Surah 27 — An-Naml',
    teaser: 'A queen of extraordinary wealth and wisdom — tested by Sulaiman\'s knowledge, outmaneuvered by divine truth, and ultimately brought to submission by the clarity of what she witnessed. Her story shows that power and intelligence are no barrier when truth presents itself completely.',
    featuredVerse: { surah: 27, ayah: 44 },
    relatedVerses: [
      { surah: 27, ayah: 22, note: 'The hoopoe bird brings news of a great queen' },
      { surah: 27, ayah: 33, note: 'Her counsel: her people\'s strength is in wisdom' },
      { surah: 27, ayah: 42, note: 'Her throne transformed before she arrived' },
    ],
  },

  {
    id: 'khadir',
    title: 'Musa and Al-Khadir',
    titleArabic: 'مُوسَى وَالْخَضِرُ',
    category: 'nation',
    surahRef: 'Surah 18 — Al-Kahf',
    teaser: 'Musa — one of the greatest prophets — was told to seek a man more knowledgeable and learn patience. Three acts that seemed unjust were each revealed as divine wisdom hidden beneath the surface. What we cannot understand is not necessarily wrong.',
    featuredVerse: { surah: 18, ayah: 65 },
    relatedVerses: [
      { surah: 18, ayah: 66, note: 'Musa asks: may I follow you and learn?' },
      { surah: 18, ayah: 68, note: 'You cannot bear patience with what you do not encompass' },
      { surah: 18, ayah: 82, note: 'The final explanation: all three acts were mercy' },
    ],
  },

  {
    id: 'luqman',
    title: 'Luqman the Wise',
    titleArabic: 'لُقْمَانُ الْحَكِيمُ',
    category: 'nation',
    surahRef: 'Surah 31 — Luqman',
    teaser: 'A wise man — not a prophet — whose advice to his son is preserved in the Quran for all of humanity. In ten verses: monotheism, gratitude, humility, prayer, commanding good, forbidding evil, and patience. The most complete Quranic guide to living and parenting.',
    featuredVerse: { surah: 31, ayah: 17 },
    relatedVerses: [
      { surah: 31, ayah: 13, note: 'O my son, do not associate anything with Allah' },
      { surah: 31, ayah: 18, note: 'Do not walk arrogantly on the earth' },
      { surah: 31, ayah: 19, note: 'Be moderate in your pace and lower your voice' },
    ],
  },

  {
    id: 'night-journey',
    title: 'The Night Journey',
    titleArabic: 'الْإِسْرَاءُ وَالْمِعْرَاجُ',
    category: 'nation',
    surahRef: 'Surahs 17, 53',
    teaser: 'In the Prophet\'s year of grief, after losing Khadija and Abu Talib, Allah took him by night from Makkah to Jerusalem and through the heavens. The gift brought back was salah. The journey teaches: the greatest gifts arrive in the deepest valleys.',
    featuredVerse: { surah: 17, ayah: 1 },
    relatedVerses: [
      { surah: 17, ayah: 60, note: 'The vision We showed you was a trial for the people' },
      { surah: 53, ayah: 13, note: 'He saw him in another descent near the Lote Tree' },
      { surah: 53, ayah: 18, note: 'He saw the greatest signs of his Lord' },
    ],
  },

  {
    id: 'elephant',
    title: 'The People of the Elephant',
    titleArabic: 'أَصْحَابُ الْفِيلِ',
    category: 'nation',
    surahRef: 'Surah 105 — Al-Fil',
    teaser: 'Abraha marched with war elephants to demolish the Kaaba in the year the Prophet was born. Allah sent flocks of birds with stones of baked clay — and the most powerful army of its time was left like eaten straw. The Kaaba needed no human defender.',
    featuredVerse: { surah: 105, ayah: 1 },
    relatedVerses: [
      { surah: 105, ayah: 2, note: 'Did He not make their plan go astray?' },
      { surah: 105, ayah: 3, note: 'He sent upon them birds in flocks' },
      { surah: 105, ayah: 5, note: 'He made them like eaten straw' },
    ],
  },

  {
    id: 'hijra',
    title: 'The Hijra — Migration to Madinah',
    titleArabic: 'الْهِجْرَةُ إِلَى الْمَدِينَةِ',
    category: 'nation',
    surahRef: 'Surahs 8, 9',
    teaser: 'Surrounded in a cave with only his companion, enemies at the entrance, the Prophet said: "Do not grieve — Allah is with us." The Hijra is the Quran\'s account of how divine protection operates when every human option has run out.',
    featuredVerse: { surah: 9, ayah: 40 },
    relatedVerses: [
      { surah: 8, ayah: 30, note: 'They plotted — and Allah planned — Allah is the best planner' },
      { surah: 2, ayah: 218, note: 'Those who emigrated and strove in Allah\'s cause' },
      { surah: 9, ayah: 20, note: 'Those who emigrated are greater in rank with Allah' },
    ],
  },

  {
    id: 'badr',
    title: 'The Battle of Badr',
    titleArabic: 'غَزْوَةُ بَدْرٍ',
    category: 'nation',
    surahRef: 'Surahs 3, 8',
    teaser: '313 believers against 1,000 of Quraysh. The first major confrontation of early Islam was decided not by numbers but by divine reinforcement. Badr teaches the Quran\'s equation for victory: sincere preparation plus tawakkul, and the outcome belongs to Allah.',
    featuredVerse: { surah: 8, ayah: 17 },
    relatedVerses: [
      { surah: 8, ayah: 9, note: 'Allah reinforced you with angels descending' },
      { surah: 3, ayah: 123, note: 'Allah helped you at Badr when you were weak' },
      { surah: 8, ayah: 45, note: 'O believers, when you meet an enemy — be firm' },
    ],
  },

  {
    id: 'adam-creation',
    title: 'The Creation of Adam',
    titleArabic: 'خَلْقُ آدَمَ',
    category: 'nation',
    surahRef: 'Surahs 2, 7, 15, 17, 18, 20, 38',
    teaser: 'The Quran returns seven times to the moment Allah created Adam, breathed into him, and commanded the angels to prostrate — and Iblis refused. The creation story is the origin of human dignity, the beginning of free will, and the first lesson in the danger of arrogance.',
    featuredVerse: { surah: 15, ayah: 29 },
    relatedVerses: [
      { surah: 2, ayah: 30, note: 'I am placing a vicegerent on the earth — angels question' },
      { surah: 17, ayah: 70, note: 'We have honoured the children of Adam' },
      { surah: 38, ayah: 76, note: 'Iblis: I am better than him — I was created from fire' },
    ],
  },

  {
    id: 'yawm-qiyama',
    title: 'The Day of Judgment',
    titleArabic: 'يَوْمُ الْقِيَامَةِ',
    category: 'nation',
    surahRef: 'Surahs 75, 81, 82, 83, 84, 99, 101',
    teaser: 'The Quran returns again and again to the Day of Judgment — not to produce fear for its own sake, but to reorient perspective. An atom\'s weight of good will be seen; an atom\'s weight of ill will be seen. Nothing done in this life is lost or unaccounted for.',
    featuredVerse: { surah: 99, ayah: 7 },
    relatedVerses: [
      { surah: 75, ayah: 3, note: 'Does man think We will not reassemble his bones?' },
      { surah: 82, ayah: 10, note: 'Over you are appointed guardians, noble, recording' },
      { surah: 84, ayah: 6, note: 'You are laboring toward your Lord and will meet Him' },
    ],
  },

  // ── LESSONS ───────────────────────────────────────────────────────────────

  {
    id: 'patience',
    title: 'The Power of Patience',
    titleArabic: 'الصَّبْرُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 39, 94',
    teaser: 'Sabr appears over 90 times in the Quran. It is not passive resignation — it is the active, conscious choice to trust Allah\'s wisdom through every hardship, delay, and loss. "Indeed, Allah is with the patient" is among the most repeated promises in the Quran.',
    featuredVerse: { surah: 2, ayah: 153 },
    relatedVerses: [
      { surah: 2, ayah: 155, note: 'Allah announces the tests that are coming' },
      { surah: 2, ayah: 157, note: 'The reward of those who return to Allah in difficulty' },
      { surah: 39, ayah: 10, note: 'The patient are given their reward without limit' },
    ],
  },

  {
    id: 'tawakkul',
    title: 'Trust in Allah',
    titleArabic: 'التَّوَكُّلُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 9, 39, 65',
    teaser: 'Tawakkul is not inaction — it is taking every available means, then releasing the outcome entirely to Allah. "Tie your camel, then trust in Allah." The birds fly out in reliance every morning and return full. Exert fully, then submit the outcome.',
    featuredVerse: { surah: 65, ayah: 3 },
    relatedVerses: [
      { surah: 3, ayah: 159, note: 'When you decide on a matter, put your trust in Allah' },
      { surah: 3, ayah: 173, note: '"Allah is sufficient for us" — said facing an army' },
      { surah: 9, ayah: 51, note: 'Nothing touches us except what Allah has decreed' },
    ],
  },

  {
    id: 'shukr',
    title: 'Gratitude (Shukr)',
    titleArabic: 'الشُّكْرُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 14, 16, 27, 31',
    teaser: '"If you are grateful, I will surely increase you." One of the most direct divine promises in the Quran. Shukr is not merely saying Alhamdulillah — it operates through the heart, the tongue, and the limbs, and it transforms how you see every moment of your life.',
    featuredVerse: { surah: 14, ayah: 7 },
    relatedVerses: [
      { surah: 2, ayah: 152, note: 'Remember Me and I will remember you — be grateful' },
      { surah: 16, ayah: 18, note: 'You cannot enumerate the blessings of Allah' },
      { surah: 27, ayah: 40, note: 'Sulaiman: "This is from the favour of my Lord"' },
    ],
  },

  {
    id: 'tawbah',
    title: 'Repentance (Tawbah)',
    titleArabic: 'التَّوْبَةُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 4, 25, 39, 66',
    teaser: 'The door of repentance is open until the last breath. The Quran uses tawbah in a form that implies Allah also "turning" toward the servant — a mutual returning. Do not despair of the mercy of Allah. Indeed, He forgives all sins.',
    featuredVerse: { surah: 39, ayah: 53 },
    relatedVerses: [
      { surah: 3, ayah: 135, note: 'Those who remember Allah and seek forgiveness for sins' },
      { surah: 25, ayah: 70, note: 'Allah will change their sins into good deeds' },
      { surah: 4, ayah: 110, note: 'Whoever does evil then seeks forgiveness — finds Allah forgiving' },
    ],
  },

  {
    id: 'dua',
    title: 'The Power of Dua',
    titleArabic: 'الدُّعَاءُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 7, 40',
    teaser: 'The Quran calls dua "the essence of worship." Allah promises to respond to every call — not always in the form expected, but always in the way that is best. "I am near" is not a metaphor. It is a divine statement about the accessibility of the Most High.',
    featuredVerse: { surah: 2, ayah: 186 },
    relatedVerses: [
      { surah: 7, ayah: 55, note: 'Call upon your Lord in humility and privately' },
      { surah: 40, ayah: 60, note: 'Call upon Me — I will respond to you' },
      { surah: 3, ayah: 38, note: 'Zakariyya\'s dua — a model of calling Allah secretly' },
    ],
  },

  {
    id: 'dhikr',
    title: 'Remembrance of Allah',
    titleArabic: 'الذِّكْرُ',
    category: 'lesson',
    surahRef: 'Surahs 13, 29, 33, 62',
    teaser: '"Verily, in the remembrance of Allah do hearts find rest." Not distraction, not success, not accumulation — remembrance. The Quran identifies dhikr as the specific remedy for a restless soul. The heart was made for remembrance of its Creator.',
    featuredVerse: { surah: 13, ayah: 28 },
    relatedVerses: [
      { surah: 33, ayah: 41, note: 'O believers, remember Allah with much remembrance' },
      { surah: 29, ayah: 45, note: 'Remembrance of Allah is greater than prayer itself' },
      { surah: 62, ayah: 10, note: 'And remember Allah much that you may succeed' },
    ],
  },

  {
    id: 'rizq',
    title: 'Divine Provision (Rizq)',
    titleArabic: 'الرِّزْقُ',
    category: 'lesson',
    surahRef: 'Surahs 11, 29, 51, 65',
    teaser: 'There is no creature on earth but that its provision is upon Allah. This does not mean you stop working — it means you stop carrying the anxiety of ultimate provision on your own shoulders. Work is your means; Allah is your Provider.',
    featuredVerse: { surah: 11, ayah: 6 },
    relatedVerses: [
      { surah: 51, ayah: 22, note: 'In heaven is your provision and what you are promised' },
      { surah: 29, ayah: 60, note: 'Many creatures do not carry their provision — Allah provides' },
      { surah: 65, ayah: 3, note: 'Whoever trusts in Allah — He is sufficient for him' },
    ],
  },

  {
    id: 'ilm',
    title: 'Seeking Knowledge',
    titleArabic: 'طَلَبُ الْعِلْمِ',
    category: 'lesson',
    surahRef: 'Surahs 20, 58, 96',
    teaser: 'The first revealed word was "Read." The Quran elevates those who know above those who do not — yet the knowledge it prizes is not disconnected from taqwa. The only supplication Allah taught the Prophet to make for increase was for more knowledge.',
    featuredVerse: { surah: 20, ayah: 114 },
    relatedVerses: [
      { surah: 96, ayah: 1, note: 'Read in the name of your Lord who created' },
      { surah: 58, ayah: 11, note: 'Allah raises those who have been given knowledge in degrees' },
      { surah: 35, ayah: 28, note: 'Only those with knowledge truly fear Allah' },
    ],
  },

  {
    id: 'adl',
    title: 'Justice (Adl)',
    titleArabic: 'الْعَدْلُ',
    category: 'lesson',
    surahRef: 'Surahs 4, 5, 16',
    teaser: 'The Quran commands justice even against yourself, your parents, or those you love. It is not justice when convenient — it is an unwavering commitment to truth regardless of who benefits. Among the most demanding and most repeated commands in the entire Quran.',
    featuredVerse: { surah: 4, ayah: 135 },
    relatedVerses: [
      { surah: 5, ayah: 8, note: 'Let not hatred of a people cause you to be unjust' },
      { surah: 16, ayah: 90, note: 'Allah commands justice, ihsan, and giving to relatives' },
      { surah: 4, ayah: 58, note: 'When you judge between people, judge with justice' },
    ],
  },

  {
    id: 'forgiveness',
    title: 'Forgiveness (Al-\'Afw)',
    titleArabic: 'الْعَفْوُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 7, 24, 42, 64',
    teaser: 'The Quran pairs Allah\'s quality of forgiving with a direct invitation to the believers: can you also pardon? Pardoning those who wronged you is not weakness — it is described as goodness (ihsan), and Allah loves those who choose it.',
    featuredVerse: { surah: 3, ayah: 134 },
    relatedVerses: [
      { surah: 2, ayah: 237, note: 'To forgive is nearer to taqwa — do not forget the favour between you' },
      { surah: 24, ayah: 22, note: 'Should they not forgive? — Do you not wish Allah to forgive you?' },
      { surah: 42, ayah: 43, note: 'Whoever forgives and reconciles — his reward is with Allah' },
    ],
  },

  {
    id: 'brotherhood',
    title: 'Brotherhood in Islam',
    titleArabic: 'الأُخُوَّةُ الإِسْلَامِيَّةُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 49',
    teaser: 'The believers are brothers — the Quran declares this as an ontological fact, not just an aspiration. Surah Al-Hujurat dedicates most of its verses to how believers must treat one another. No mockery, no suspicion, no backbiting. The community is one body.',
    featuredVerse: { surah: 49, ayah: 10 },
    relatedVerses: [
      { surah: 3, ayah: 103, note: 'Hold firmly to the rope of Allah all together — do not be divided' },
      { surah: 49, ayah: 11, note: 'Do not mock, do not insult, do not call bad names' },
      { surah: 49, ayah: 12, note: 'Avoid much suspicion — some suspicion is sin' },
    ],
  },

  {
    id: 'akhirah',
    title: 'The Hereafter (Al-Akhirah)',
    titleArabic: 'الآخِرَةُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 75, 82, 99',
    teaser: 'The Quran returns to the Hereafter not to produce dread but to provide perspective. Every worldly attachment, every injustice, every grief is weighed against it. The one who truly internalises the Akhirah lives differently in the present — not paralysed, but purposeful.',
    featuredVerse: { surah: 2, ayah: 281 },
    relatedVerses: [
      { surah: 3, ayah: 185, note: 'Every soul shall taste death — and you will be paid on the Day' },
      { surah: 75, ayah: 3, note: 'Does man think We will not reassemble his bones?' },
      { surah: 99, ayah: 7, note: 'Whoever does an atom\'s weight of good will see it' },
    ],
  },

  {
    id: 'signs',
    title: 'Signs of Allah in Creation',
    titleArabic: 'آيَاتُ اللهِ فِي الْخَلْقِ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 10, 30, 45',
    teaser: 'The Quran repeatedly points to creation as evidence — the alternation of day and night, the water falling from the sky, the bee, the spider, the human embryo. These are not nature facts: they are ayahs (signs) placed there specifically for people who reflect.',
    featuredVerse: { surah: 3, ayah: 190 },
    relatedVerses: [
      { surah: 30, ayah: 22, note: 'The creation of the heavens and earth and diversity of tongues' },
      { surah: 45, ayah: 4, note: 'In your own creation and in the creatures He scattered are signs' },
      { surah: 2, ayah: 164, note: 'In the alternation of night and day are signs for the wise' },
    ],
  },

  {
    id: 'sidq',
    title: 'Truthfulness (As-Sidq)',
    titleArabic: 'الصِّدْقُ',
    category: 'lesson',
    surahRef: 'Surahs 9, 33, 39',
    teaser: '"O you who believe, fear Allah and be with the truthful." Sidq is paired directly with taqwa in the Quran — it is not merely about not lying, but an entire orientation of the soul toward truth in speech, intention, and action in every dimension of life.',
    featuredVerse: { surah: 9, ayah: 119 },
    relatedVerses: [
      { surah: 33, ayah: 35, note: 'The truthful men and women — for them Allah has prepared forgiveness' },
      { surah: 39, ayah: 33, note: 'He who brought the truth and those who confirmed it' },
      { surah: 9, ayah: 100, note: 'The forerunners — the first of the emigrants and helpers' },
    ],
  },

  {
    id: 'charity',
    title: 'Charity and Generosity',
    titleArabic: 'الصَّدَقَةُ وَالإِنْفَاقُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 57, 63',
    teaser: 'One seed grows seven ears, each carrying a hundred grains. The Quran\'s arithmetic of giving is not about economics — it is about the purity of the hand and heart from which the giving flows. Spending in Allah\'s way multiplies in ways no worldly calculation can measure.',
    featuredVerse: { surah: 2, ayah: 261 },
    relatedVerses: [
      { surah: 2, ayah: 271, note: 'If you give charity openly — it is good; secretly — better' },
      { surah: 63, ayah: 10, note: 'Spend before death comes and you say — if only I had more time' },
      { surah: 3, ayah: 92, note: 'You will not attain righteousness until you spend what you love' },
    ],
  },

  {
    id: 'family',
    title: 'Family and Kinship',
    titleArabic: 'صِلَةُ الرَّحِمِ',
    category: 'lesson',
    surahRef: 'Surahs 4, 13, 16, 17',
    teaser: 'The Quran connects consciousness of Allah directly to maintaining family ties. Silat al-rahim is so foundational that cutting it is described as equivalent to corruption on earth. How you treat your relatives is a direct expression of your relationship with Allah.',
    featuredVerse: { surah: 4, ayah: 1 },
    relatedVerses: [
      { surah: 13, ayah: 21, note: 'Those who join what Allah commanded to be joined' },
      { surah: 17, ayah: 23, note: 'Do not say "ugh" to your parents — nor repel them' },
      { surah: 16, ayah: 90, note: 'Allah commands giving to relatives — and forbids severing' },
    ],
  },

  // ── MORE NATIONS & EVENTS ──────────────────────────────────────────────────

  {
    id: 'mithaq',
    title: 'The Primordial Covenant',
    titleArabic: 'الْمِيثَاقُ',
    category: 'nation',
    surahRef: 'Surahs 7, 33, 36',
    teaser: 'Before any of us was born, every soul testified that Allah is their Lord. "Am I not your Lord?" — "Yes, we testify." The Quran says this covenant was taken so no soul can claim unawareness on the Day of Judgment. Faith is not new knowledge — it is remembering what you already knew.',
    featuredVerse: { surah: 7, ayah: 172 },
    relatedVerses: [
      { surah: 2, ayah: 27, note: 'Those who break Allah\'s covenant — they are the losers' },
      { surah: 36, ayah: 60, note: 'Did I not covenant with you, O children of Adam?' },
      { surah: 33, ayah: 72, note: 'The trust was offered to the heavens — man accepted it' },
    ],
  },

  {
    id: 'ashab-ukhdud',
    title: 'Companions of the Ditch',
    titleArabic: 'أَصْحَابُ الأُخْدُودِ',
    category: 'nation',
    surahRef: 'Surah 85 — Al-Buruj',
    teaser: 'A tyrant king ordered believers thrown alive into burning trenches — their only crime was saying "Our Lord is Allah." The Quran tells their story in eight verses: the heavens witnessed everything, and the persecutors who believed they had won had already sealed their own destruction.',
    featuredVerse: { surah: 85, ayah: 8 },
    relatedVerses: [
      { surah: 85, ayah: 4, note: 'Cursed were the companions of the ditch' },
      { surah: 85, ayah: 11, note: 'Those who believed and did righteous deeds — for them are gardens' },
      { surah: 85, ayah: 12, note: 'Indeed, the vengeance of your Lord is severe' },
    ],
  },

  {
    id: 'mumin-firawn',
    title: 'The Believer in Pharaoh\'s Court',
    titleArabic: 'مُؤْمِنُ آلِ فِرْعَوْنَ',
    category: 'nation',
    surahRef: 'Surah 40 — Ghafir',
    teaser: 'In the heart of Pharaoh\'s court, a man concealed his faith — and when truth was about to be crushed, he stood and spoke: "Would you kill a man because he says my Lord is Allah?" He is the Quran\'s model of speaking truth alone in a room full of power.',
    featuredVerse: { surah: 40, ayah: 28 },
    relatedVerses: [
      { surah: 40, ayah: 32, note: 'He warned: I fear for you the Day of Mutual Calling' },
      { surah: 40, ayah: 38, note: 'Follow me — I will guide you to the right path' },
      { surah: 40, ayah: 44, note: 'I entrust my affair to Allah — He sees His servants well' },
    ],
  },

  {
    id: 'sahara-firawn',
    title: 'The Magicians Who Believed',
    titleArabic: 'سَحَرَةُ فِرْعَوْنَ',
    category: 'nation',
    surahRef: 'Surahs 7, 20, 26',
    teaser: 'Pharaoh summoned Egypt\'s greatest sorcerers to defeat Musa — and they were defeated in seconds. In that same moment, without hesitation, they prostrated and declared faith. Their instant conversion is the Quran\'s testimony: truth, when seen with clear eyes, cannot be rationally denied.',
    featuredVerse: { surah: 7, ayah: 121 },
    relatedVerses: [
      { surah: 7, ayah: 123, note: 'Pharaoh: you believed before I gave you permission!' },
      { surah: 7, ayah: 125, note: 'They said: indeed to our Lord we will return' },
      { surah: 20, ayah: 73, note: 'We will never prefer you over what has come to us of clear signs' },
    ],
  },

  {
    id: 'hudaybiyyah',
    title: 'The Treaty of Hudaybiyyah',
    titleArabic: 'صُلْحُ الْحُدَيْبِيَةِ',
    category: 'nation',
    surahRef: 'Surah 48 — Al-Fath',
    teaser: 'The Muslims were turned away from Makkah, forced into a treaty that seemed humiliating — then told it was a manifest victory. Hudaybiyyah is the Quran\'s most powerful lesson in divine planning: what appears to be defeat may be the exact opening Allah needed to set the future in motion.',
    featuredVerse: { surah: 48, ayah: 1 },
    relatedVerses: [
      { surah: 48, ayah: 4, note: 'He sent tranquility into the hearts of the believers' },
      { surah: 48, ayah: 18, note: 'Allah was well pleased with the believers who pledged allegiance' },
      { surah: 48, ayah: 27, note: 'Allah will fulfil the vision shown to His Messenger in truth' },
    ],
  },

  {
    id: 'asiya',
    title: 'Asiya — Wife of Pharaoh',
    titleArabic: 'آسِيَةُ امْرَأَةُ فِرْعَوْنَ',
    category: 'nation',
    surahRef: 'Surahs 28, 66',
    teaser: 'She was married to the most powerful and most tyrannical man in the Quran — and she chose Allah over all of it. Her prayer is preserved in the Quran forever: "My Lord, build for me near You a house in Paradise." She is proof that your environment, no matter how dark, does not determine your soul\'s destination.',
    featuredVerse: { surah: 66, ayah: 11 },
    relatedVerses: [
      { surah: 28, ayah: 9, note: 'Asiya: a comfort of the eye for me and for you — about baby Musa' },
      { surah: 66, ayah: 12, note: 'Maryam presented alongside Asiya as examples for believers' },
      { surah: 40, ayah: 28, note: 'The believer who also concealed his faith in Pharaoh\'s court' },
    ],
  },

  // ── MORE LESSONS ──────────────────────────────────────────────────────────

  {
    id: 'taqwa',
    title: 'God-Consciousness (Taqwa)',
    titleArabic: 'التَّقْوَى',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 4, 49',
    teaser: 'Taqwa is the most frequently commanded quality in the Quran. More than fear, it is a heightened awareness that Allah sees all things — which transforms every private moment into an act of worship or accountability. The most honoured of people with Allah is the one most conscious of Him.',
    featuredVerse: { surah: 49, ayah: 13 },
    relatedVerses: [
      { surah: 2, ayah: 177, note: 'Righteousness is not in turning faces — the definition of taqwa' },
      { surah: 3, ayah: 102, note: 'Fear Allah as He deserves to be feared' },
      { surah: 59, ayah: 18, note: 'Let every soul look to what it has prepared for tomorrow' },
    ],
  },

  {
    id: 'ikhlas',
    title: 'Sincerity of Intention (Ikhlas)',
    titleArabic: 'الإِخْلَاصُ',
    category: 'lesson',
    surahRef: 'Surahs 18, 39, 98, 112',
    teaser: 'Every deed is weighed not only by what it is, but by what it is for. Ikhlas — pure sincerity — is the difference between a deed that reaches Allah and one that evaporates. All of worship narrows to this single point: is this done for Allah alone?',
    featuredVerse: { surah: 98, ayah: 5 },
    relatedVerses: [
      { surah: 39, ayah: 3, note: 'Pure worship belongs to Allah alone' },
      { surah: 18, ayah: 110, note: 'Let him not associate anyone in the worship of his Lord' },
      { surah: 112, ayah: 1, note: 'Say: He is Allah, the One — the entire Surah of Ikhlas' },
    ],
  },

  {
    id: 'salah',
    title: 'The Gift of Prayer (Salah)',
    titleArabic: 'الصَّلَاةُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 4, 20, 23, 29',
    teaser: 'Salah is the second pillar and the Quran\'s most repeated command after tawhid. It prevents immorality, connects the servant to Allah five times daily, and is the first account settled on the Day of Judgment. It was the gift the Prophet brought back from the Night Journey.',
    featuredVerse: { surah: 29, ayah: 45 },
    relatedVerses: [
      { surah: 2, ayah: 45, note: 'Seek help through patience and prayer' },
      { surah: 4, ayah: 103, note: 'Prayer is decreed upon the believers at fixed appointed times' },
      { surah: 20, ayah: 14, note: 'Establish prayer for My remembrance' },
    ],
  },

  {
    id: 'ihsan',
    title: 'Excellence in All Things (Ihsan)',
    titleArabic: 'الإِحْسَانُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 6, 16, 55',
    teaser: 'Ihsan is the highest level of worship — to do everything as though you see Allah, and if you cannot see Him, knowing that He sees you. The Quran pairs ihsan with justice as the twin commands that build the virtuous individual and the righteous society.',
    featuredVerse: { surah: 16, ayah: 90 },
    relatedVerses: [
      { surah: 2, ayah: 195, note: 'Do good — indeed Allah loves the doers of good' },
      { surah: 55, ayah: 60, note: 'Is the reward for good anything but good?' },
      { surah: 6, ayah: 160, note: 'Whoever comes with a good deed will have ten times its like' },
    ],
  },

  {
    id: 'qalb',
    title: 'The Spiritual Heart',
    titleArabic: 'الْقَلْبُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 3, 26, 83',
    teaser: 'The heart in the Quran is not a mere organ — it is the seat of faith, understanding, and consciousness. It can be sound or diseased, alive or sealed. On the Day of Judgment, only one thing benefits: coming to Allah with a heart that is sound.',
    featuredVerse: { surah: 26, ayah: 89 },
    relatedVerses: [
      { surah: 2, ayah: 7, note: 'Allah has set a seal upon their hearts — the sealed heart described' },
      { surah: 3, ayah: 8, note: 'Our Lord, do not let our hearts deviate after You have guided us' },
      { surah: 83, ayah: 14, note: 'Rather the rust has covered their hearts from what they earned' },
    ],
  },

  {
    id: 'rahmah',
    title: 'Mercy (Rahmah)',
    titleArabic: 'الرَّحْمَةُ',
    category: 'lesson',
    surahRef: 'Surahs 6, 7, 21, 48',
    teaser: 'Allah describes Himself as the Most Merciful more than any other attribute — it opens every surah. His mercy encompasses all things. And those who show mercy to other creation are promised mercy from the Most Merciful.',
    featuredVerse: { surah: 7, ayah: 156 },
    relatedVerses: [
      { surah: 6, ayah: 12, note: 'He has decreed mercy upon Himself' },
      { surah: 21, ayah: 107, note: 'We sent you only as a mercy to the worlds' },
      { surah: 48, ayah: 29, note: 'Mercy between one another — the sign of the believers' },
    ],
  },

  {
    id: 'tawadu',
    title: 'Humility (Tawadu\')',
    titleArabic: 'التَّوَاضُعُ',
    category: 'lesson',
    surahRef: 'Surahs 7, 17, 25, 31',
    teaser: 'The Quran\'s portrait of the ideal believer begins with how they walk — "those who walk upon the earth in humility." Pride was the original sin of Iblis. Every prostration in prayer is a daily renewal of the surrender that arrogance refused.',
    featuredVerse: { surah: 25, ayah: 63 },
    relatedVerses: [
      { surah: 17, ayah: 37, note: 'Do not walk arrogantly — you cannot split the earth' },
      { surah: 31, ayah: 18, note: 'Do not turn your cheek in contempt toward people' },
      { surah: 7, ayah: 13, note: 'Iblis cast out — his pride came before his fall' },
    ],
  },

  {
    id: 'jannah',
    title: 'Paradise (Al-Jannah)',
    titleArabic: 'الْجَنَّةُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 9, 50, 55, 56',
    teaser: 'The Quran describes Jannah with more care than almost any other subject — gardens, rivers, companionship, divine satisfaction. Yet its highest reward is not the gardens: it is seeing Allah. The people of Jannah will feel, upon entering, that they were never sad.',
    featuredVerse: { surah: 55, ayah: 46 },
    relatedVerses: [
      { surah: 3, ayah: 133, note: 'Race toward a garden as wide as the heavens and earth' },
      { surah: 9, ayah: 72, note: 'The pleasure of Allah is the greatest — the supreme achievement' },
      { surah: 50, ayah: 35, note: 'They will have whatever they wish — and with Us is more' },
    ],
  },

  {
    id: 'shaytan',
    title: 'The Enemy (Shaytan)',
    titleArabic: 'الشَّيْطَانُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 7, 14, 35',
    teaser: 'The Quran introduces Iblis in the very first human story — he refused, became an enemy, and vowed to mislead humanity until the Day of Judgment. Knowing how Shaytan operates — through whisper, gradual steps, and beautified desires — is essential protective knowledge in the Quran.',
    featuredVerse: { surah: 35, ayah: 6 },
    relatedVerses: [
      { surah: 2, ayah: 168, note: 'Do not follow the footsteps of Satan — he is a clear enemy' },
      { surah: 7, ayah: 200, note: 'If a whisper from Satan comes — seek refuge in Allah' },
      { surah: 14, ayah: 22, note: 'Shaytan\'s own honest confession on the Day of Judgment' },
    ],
  },

  {
    id: 'nafs',
    title: 'Understanding the Self (Nafs)',
    titleArabic: 'النَّفْسُ',
    category: 'lesson',
    surahRef: 'Surahs 12, 75, 89, 91',
    teaser: 'The Quran describes the nafs in three stages: the soul that inclines to evil, the soul that reproaches itself, and the soul that reaches tranquility and returns to Allah at peace. Understanding which stage you are in — and how to rise — is one of the Quran\'s deepest invitations.',
    featuredVerse: { surah: 91, ayah: 7 },
    relatedVerses: [
      { surah: 12, ayah: 53, note: 'The soul inclines to evil — except those shown Allah\'s mercy' },
      { surah: 75, ayah: 2, note: 'I swear by the self-reproaching soul' },
      { surah: 89, ayah: 27, note: 'O tranquil soul — return to your Lord, well-pleased and pleasing' },
    ],
  },

  {
    id: 'istighfar',
    title: 'Seeking Forgiveness (Istighfar)',
    titleArabic: 'الاسْتِغْفَارُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 4, 11, 51, 71',
    teaser: 'The Quran describes the best of believers as those seeking forgiveness in the hours before dawn — long after others sleep. Istighfar is not only for major sins; it is a constant practice that opens the doors of provision, lifts distress, and keeps the heart connected to Allah\'s boundless mercy.',
    featuredVerse: { surah: 51, ayah: 18 },
    relatedVerses: [
      { surah: 3, ayah: 17, note: 'Those who ask forgiveness in the early morning hours' },
      { surah: 11, ayah: 90, note: 'Seek forgiveness of your Lord and then turn back to Him' },
      { surah: 71, ayah: 10, note: 'Seek forgiveness — He will send rain upon you in abundance' },
    ],
  },

  {
    id: 'zuhd',
    title: 'Detachment from the World (Zuhd)',
    titleArabic: 'الزُّهْدُ',
    category: 'lesson',
    surahRef: 'Surahs 3, 18, 28, 57',
    teaser: 'The Quran describes the dunya as amusement, diversion, adornment, boasting, and rivalry — then says the Hereafter is far better. Zuhd is not poverty; it is using the world without letting it possess your heart. The dunya is a crossing, not a destination.',
    featuredVerse: { surah: 57, ayah: 20 },
    relatedVerses: [
      { surah: 3, ayah: 14, note: 'The love of desires made appealing — but the best return is with Allah' },
      { surah: 18, ayah: 46, note: 'Wealth and children are adornments of the life of this world' },
      { surah: 28, ayah: 77, note: 'Seek the Hereafter — but do not forget your share of this world' },
    ],
  },

  {
    id: 'ramadan',
    title: 'Ramadan and the Quran',
    titleArabic: 'رَمَضَانُ وَالْقُرْآنُ',
    category: 'lesson',
    surahRef: 'Surahs 2, 97',
    teaser: 'Ramadan is identified in the Quran by one defining characteristic: the month the Quran was revealed. The fasting, the night prayers, the charity — all flow from that anchoring fact. It is an annual invitation to return to the Book that was meant to guide every aspect of your life.',
    featuredVerse: { surah: 2, ayah: 185 },
    relatedVerses: [
      { surah: 97, ayah: 1, note: 'We sent it down in the Night of Power' },
      { surah: 97, ayah: 3, note: 'The Night of Power is better than a thousand months' },
      { surah: 2, ayah: 183, note: 'Fasting prescribed for you as it was prescribed for those before you' },
    ],
  },

  {
    id: 'living-quran',
    title: 'Living with the Quran',
    titleArabic: 'الْعَيْشُ مَعَ الْقُرْآنِ',
    category: 'lesson',
    surahRef: 'Surahs 2, 47, 56, 59',
    teaser: 'The Quran was not revealed to be recited once then shelved — it was revealed to be lived. "This is the Book about which there is no doubt, a guidance." The relationship it calls for is transformative: to let it shape how you think, what you fear, what you love, and how you treat every person you meet.',
    featuredVerse: { surah: 2, ayah: 2 },
    relatedVerses: [
      { surah: 47, ayah: 24, note: 'Do they not reflect upon the Quran — or are hearts locked?' },
      { surah: 59, ayah: 21, note: 'If We had sent this Quran on a mountain it would crumble in awe' },
      { surah: 56, ayah: 79, note: 'None shall touch it except the purified' },
    ],
  },

];
