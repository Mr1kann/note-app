import initialNotes from "./data/notes.js";

const STORAGE_KEY = "my_notes";

function isLocalStorageAvailable() {
  try {
    const testKey = "__test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

export function loadNotes() {
  if (isLocalStorageAvailable()) {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      console.log("📦 Load from localStorage");
      return JSON.parse(saved);
    }
    console.log("🆕 Initialize with initialNotes");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialNotes));
    return initialNotes;
  } else {
    console.warn("⚠️ localStorage not available, fallback to initialNotes only");
    return initialNotes;
  }
}

export function saveNotes(notes) {
  if (isLocalStorageAvailable()) {
    console.log("💾 Save to localStorage", notes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } else {
    console.warn("⚠️ localStorage not available, skip save");
  }
}
