//------Loading from local storage------
const STORAGE_KEY = "wordleWords";
export async function getWords() {
  // 1: if localStorage
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }

  // 2: load from file
  const res = await fetch("/assets/valid-words.txt");
  const text = await res.text();

  const words = text
    .trim()
    .split(/\r?\n/)
    .map((w) => w.toLowerCase());

  // 3: save to local storage
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));

  return words;
}
