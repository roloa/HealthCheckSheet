/**
 * @typedef {"good" | "warning" | "bad" | "coping"} QuestionAttribute
 */

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {string} name
 * @property {QuestionAttribute} attribute
 */

export const QUESTION_ATTRIBUTES = [
  "good",
  "warning",
  "bad",
  "coping",
];

function createQuestionId() {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).slice(2, 10);

  return `question-${timestamp}-${randomPart}`;
}

/**
 * @param {Partial<Question>} question
 * @returns {Question}
 */
export function createQuestion({
  id = createQuestionId(),
  name = "",
  attribute = "good",
} = {}) {
  return {
    id,
    name,
    attribute,
  };
}
