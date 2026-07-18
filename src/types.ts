/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface AlphabetLetter {
  letter: string;
  lowercase: string;
  name: string; // e.g. А (A)
  pronunciation: string; // in Kurdish phonetics
  englishEquivalent: string;
  exampleWordRu: string;
  exampleWordKuTrans: string;
  exampleWordKuMean: string;
  soundDescription: string; // how to pronounce in Kurdish
}

export interface VocabularyWord {
  id: string;
  russian: string;
  translation: string; // Kurdish meaning
  phonetic: string; // Kurdish transliteration of pronunciation
  level: 'A1' | 'A2' | 'B1' | 'B2';
  category: string; // e.g. Greeting, Food, Travel, etc.
  exampleRu: string;
  exampleKu: string;
}

export interface SentencePhrase {
  id: string;
  russian: string;
  translation: string;
  phonetic: string;
  category: string;
}

export interface CountrySection {
  id: string;
  title: string;
  iconName: string; // Lucide icon identifier
  summary: string;
  paragraphs: string[];
  facts: { label: string; value: string }[];
}
