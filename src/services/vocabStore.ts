export interface VocabWord {
  word: string;
  pinyin: string;
  meanings: string[];
  addedDate: string;
  srsLevel: number;
  nextReviewDate: string;
  category?: string;
}

const STORAGE_KEY = 'crl-vocab';
const SRS_INTERVALS = [0, 1, 3, 7, 14, 30];

function getVocabList(): VocabWord[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

function saveVocabList(list: VocabWord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getAllVocab(): VocabWord[] {
  return getVocabList();
}

export function addVocab(word: string, pinyin: string, meanings: string[], category?: string): void {
  const list = getVocabList();
  if (list.some(v => v.word === word)) return;
  const now = new Date().toISOString();
  list.push({
    word,
    pinyin,
    meanings,
    addedDate: now,
    srsLevel: 1,
    nextReviewDate: now,
    category,
  });
  saveVocabList(list);
}

export function removeVocab(word: string): void {
  let list = getVocabList();
  list = list.filter(v => v.word !== word);
  saveVocabList(list);
}

export function updateSRS(word: string, known: boolean): void {
  const list = getVocabList();
  const vocab = list.find(v => v.word === word);
  if (!vocab) return;
  const now = new Date();
  if (known) {
    vocab.srsLevel = Math.min(vocab.srsLevel + 1, 5);
  } else {
    vocab.srsLevel = Math.max(vocab.srsLevel - 1, 1);
  }
  const days = SRS_INTERVALS[vocab.srsLevel];
  const next = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  vocab.nextReviewDate = next.toISOString();
  saveVocabList(list);
}

export function getDueVocab(): VocabWord[] {
  const list = getVocabList();
  const now = new Date();
  return list.filter(v => new Date(v.nextReviewDate) <= now);
}