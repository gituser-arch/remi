/**
 * REMI — A BIRTHDAY EXPERIENCE (STATIONERY EDITION)
 * =================================================
 * Edit your story chapters, interactive handwritten notes, and audio filename here.
 *
 * NOTE: The Letter (Page 01 Open) and Final Letter (Page 05) are preserved verbatim.
 */

export interface StoryChapter {
  number: string;
  title: string;
  subtitle: string;
  body: string;
  accentNote: string;
  motif: 'bloom' | 'constellation' | 'horizon';
}

export interface FeelingNote {
  id: string;
  label: string;
  teaser: string;
  message: string;
  numeral: string;
}

export const SITE_CONFIG = {
  recipientName: 'Remi',
  senderName: 'Aadhi',
  /**
   * Drop your MP3 file into `src/assets/audio/` (for example `src/assets/audio/our-song.mp3`).
   * Change `preferredAudioFileName` below if you place multiple files in `src/assets/audio/`
   * or if you use `public/audio/`.
   */
  preferredAudioFileName: 'aayiram-kannumai.mp3',
  defaultTrackTitle: 'Aayiram Kannumai',
};

export const SEALED_COVER = {
  smallHeading: 'FOR SOMEONE VERY SPECIAL',
  mainHeading: 'Happy Birthday, Remi.',
  bottomLine: 'A little surprise for you.',
  sealHint: 'Press the seal to open',
};

/**
 * PAGE 1 (OPENED LETTER) — EXACT VERBATIM LETTER
 * Preserved word-for-word as written by Aadhi for Remi.
 */
export const PAGE_LETTER = {
  sheetTitle: 'A Letter From My Heart',
  dateLine: 'Written for your birthday',
  paragraphs: [
    'Dear Remi,',
    'This is your second birthday since we got together, and I want to tell you a few things.',
    'First of all, happy birthday. You are the best thing that has ever happened to me. You are the reason I work harder, and you are the reason I find so much happiness.',
    'I want to say so many things, but words will never be enough to express the love I feel for you.',
    'If I had 100 lives, I would always and always choose you — and only you.',
    'And for the rest of our lives, I want to be the first person to wish you a happy birthday.',
    'Happy birthday to the love of my life. ❤️',
  ],
  signature: '— enn swantham aadhi',
  nextLabel: 'Turn to Next Sheet',
};

export const PAGE_CELEBRATION = {
  eyebrow: 'Sheet II · The Birthday Celebration',
  heading: 'Today Is All About You.',
  subheading:
    'Printed in candlelight and rose petals—close your eyes for a quiet moment and make a birthday wish.',
  ctaLabel: 'Make a Wish',
  wishedMessage: 'May every quiet wish in your heart find its way to you.',
  nextLabel: 'Turn to Our Story',
};

export const PAGE_STORY = {
  eyebrow: 'Sheet III · Our Little Story',
  heading: 'Every Love Story Has Its Own Magic.',
  intro:
    'No photograph could hold everything you mean to me—so here are three chapters pressed into paper and light.',
  chapters: [
    {
      number: '01',
      title: 'The Beginning',
      subtitle: 'When everything softly shifted',
      body: 'Before you, days moved by like ordinary pages. Then you arrived, and suddenly the quiet moments felt brighter, warmer, and worth remembering.',
      accentNote: 'Where my favourite chapter began',
      motif: 'bloom',
    },
    {
      number: '02',
      title: 'The Memories',
      subtitle: 'Two birthdays and a thousand small joys',
      body: 'Through every ordinary afternoon, shared laugh, and quiet conversation, you have turned simple moments into treasures I carry everywhere with me.',
      accentNote: 'Held softly in every heartbeat',
      motif: 'constellation',
    },
    {
      number: '03',
      title: 'The Journey Ahead',
      subtitle: 'Every tomorrow waiting for us',
      body: 'This is only the beginning of our story. Whatever seasons come next, I want to walk through every single one of them with your hand in mine.',
      accentNote: 'Written for all our years to come',
      motif: 'horizon',
    },
  ] as StoryChapter[],
  nextLabel: 'Turn to Little Notes',
};

export const PAGE_FEELINGS = {
  eyebrow: 'Sheet IV · Little Things, Big Feelings',
  heading: "Some Feelings Don't Need Words.",
  instruction: 'Touch any folded note on this page to open what is written inside.',
  notes: [
    {
      id: 'smile',
      numeral: 'i',
      label: 'A reason I smile.',
      teaser: 'Unfold note',
      message:
        'Even on the heaviest days, the simple thought of you brings a softness to everything around me.',
    },
    {
      id: 'feeling',
      numeral: 'ii',
      label: 'My favourite feeling.',
      teaser: 'Unfold note',
      message:
        'The effortless peace of just being near you—where nothing needs to be proven and everything feels like home.',
    },
    {
      id: 'promise',
      numeral: 'iii',
      label: 'One little promise.',
      teaser: 'Unfold note',
      message:
        'To keep choosing you with patience, warmth, and quiet devotion—in every small moment and every big season.',
    },
    {
      id: 'wish',
      numeral: 'iv',
      label: 'A wish for us.',
      teaser: 'Unfold note',
      message:
        'That your birthdays always feel surrounded by the same tenderness and joy you bring into my life every day.',
    },
    {
      id: 'grace',
      numeral: 'v',
      label: 'What I admire most.',
      teaser: 'Unfold note',
      message:
        'The grace in your heart, the warmth in your presence, and the quiet magic you carry without even trying.',
    },
    {
      id: 'timeless',
      numeral: 'vi',
      label: 'In every lifetime.',
      teaser: 'Unfold note',
      message:
        'No matter how much time passes, my heart will always recognize yours first.',
    },
  ] as FeelingNote[],
  nextLabel: 'Turn to Final Letter',
};

/**
 * PAGE 5 (FINAL LETTER) — EXACT VERBATIM SENTENCE & CLOSING
 */
export const PAGE_FINALE = {
  eyebrow: 'Sheet V · Forever Yours',
  exactSentence:
    'I wish to be yours, and yours alone, for the rest of our lives.',
  greeting: 'Happy Birthday, my love.',
  closingLine1: 'With all my love,',
  closingLine2: 'Aadhi ❤️',
  replayLabel: 'Read Again',
  resealLabel: 'Return to Sealed Cover',
};

export const SHEET_LIST = [
  { id: 0, roman: 'I', title: 'The Letter' },
  { id: 1, roman: 'II', title: 'Celebration' },
  { id: 2, roman: 'III', title: 'Our Story' },
  { id: 3, roman: 'IV', title: 'Little Notes' },
  { id: 4, roman: 'V', title: 'Final Letter' },
] as const;
