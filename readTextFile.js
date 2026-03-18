//------Loading from local storage------
const STORAGE_KEY = "wordleWords";
export const message = document.querySelector(".message");
export function showMessage(msg, type) {
  message.textContent = msg;
  message.style.color = type === "error" ? "red" : "green";
}
export async function getWords() {
  try {
    // 1: if already stored into local storage
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }

    // 2: if not: load from file
    const res = await fetch("/assets/valid-words.txt");
    const text = await res.text();

    const words = text
      .trim()
      .split(/\r?\n/)
      .map((w) => w.toLowerCase());

    // 3: save to local storage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));

    return words;
  } catch (err) {
    showMessage(err, "error");
  }
}
