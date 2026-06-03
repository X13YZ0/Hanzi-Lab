import { lookup as dictLookup, type DictEntry } from '../data/dictionary';
import { lookupPersonal } from './personalDictService';
import { translateWord } from './aiService';

export interface LookupResult {
  meaning: string;
  pinyin: string;
  source: 'dictionary' | 'personal' | 'ai';
}

export async function smartLookup(word: string): Promise<LookupResult | null> {
  // 1. พจนานุกรมส่วนตัว
  const personalMeaning = lookupPersonal(word);
  if (personalMeaning) {
    return {
      meaning: personalMeaning,
      pinyin: '',
      source: 'personal',
    };
  }

  // 2. พจนานุกรมหลัก
  const entry: DictEntry | undefined = dictLookup(word);
  if (entry) {
    return {
      meaning: entry.meanings[0],
      pinyin: entry.pinyin,
      source: 'dictionary',
    };
  }

  // 3. AI แปลภาษาไทย
  const aiMeaning = await translateWord(word);
  return {
    meaning: aiMeaning,
    pinyin: '',
    source: 'ai',
  };
}
