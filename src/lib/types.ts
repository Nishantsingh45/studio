export interface Chapter {
  chapter_number: number;
  verses_count: number;
  name: string;
  translation: string;
  transliteration: string;
  meaning: {
    en: string;
    hi: string;
  };
  summary: {
    en: string;
    hi: string;
  };
}

export interface Commentary {
  author: string;
  et?: string; // English Translation
  ht?: string; // Hindi Translation
  sc?: string; // Sanskrit Commentary/Explanation
  ec?: string; // English Commentary/Explanation
}

export interface Verse {
  _id: string;
  chapter: number;
  verse: number;
  slok: string;
  transliteration: string;
  // We will primarily use these commentaries for translations and explanations
  purohit: Commentary; // English translation by Shri Purohit Swami
  rams: Commentary; // Hindi translation/commentary by Swami Ramsukhdas
  siva: Commentary; // English commentary by Swami Sivananda
}
