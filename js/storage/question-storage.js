const STORAGE_KEY = "health-check-sheet:questions";

/**
 * @returns {import("../models/question.js").Question[] | null}
 */
export function loadQuestions() {
  const storedValue = localStorage.getItem(STORAGE_KEY);

  if (storedValue === null) {
    return null;
  }

  const questions = JSON.parse(storedValue);

  if (!Array.isArray(questions)) {
    throw new TypeError("保存された設問データが配列ではありません。");
  }

  return questions;
}

/**
 * @param {import("../models/question.js").Question[]} questions
 */
export function saveQuestions(questions) {
  if (!Array.isArray(questions)) {
    throw new TypeError("保存する設問データが配列ではありません。");
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
}

export function clearQuestions() {
  localStorage.removeItem(STORAGE_KEY);
}
