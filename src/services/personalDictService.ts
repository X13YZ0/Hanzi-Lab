export interface PersonalEntry {
  word: string;
  meaning: string;
}

const STORAGE_KEY = 'crl-personal-dict';

function getList(): PersonalEntry[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveList(list: PersonalEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function getAllPersonal(): PersonalEntry[] {
  return getList();
}

export function addPersonal(word: string, meaning: string) {
  const list = getList();
  const existing = list.find(e => e.word === word);
  if (existing) {
    existing.meaning = meaning;
  } else {
    list.push({ word, meaning });
  }
  saveList(list);
}

export function lookupPersonal(word: string): string | undefined {
  return getList().find(e => e.word === word)?.meaning;
}