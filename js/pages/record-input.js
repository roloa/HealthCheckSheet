import { loadQuestions } from "../storage/question-storage.js";

const recordForm = document.querySelector("#record-form");
const recordedAtInput = document.querySelector("#recorded-at");
const questionList = document.querySelector("#record-question-list");
const questionListMessage = document.querySelector(
  "#question-list-message",
);
const questionTemplate = document.querySelector(
  "#record-question-template",
);

function toLocalDateTimeValue(date) {
  const offsetInMilliseconds = date.getTimezoneOffset() * 60_000;

  return new Date(date.getTime() - offsetInMilliseconds)
    .toISOString()
    .slice(0, 16);
}

function showQuestionMessage(message) {
  questionListMessage.textContent = message;
  questionListMessage.hidden = false;
}

function renderQuestion(question) {
  const fragment = questionTemplate.content.cloneNode(true);
  const label = fragment.querySelector(".record-question");
  const checkbox = fragment.querySelector("input");
  const questionText = fragment.querySelector(
    ".record-question-text",
  );

  label.dataset.attribute = question.attribute;
  checkbox.value = question.id;
  questionText.textContent = question.name;
  questionList.append(fragment);
}

function initializeQuestions() {
  try {
    const questions = loadQuestions();

    if (questions === null || questions.length === 0) {
      showQuestionMessage(
        "保存された設問がありません。設問設定から設問を保存してください。",
      );
      return;
    }

    for (const question of questions) {
      renderQuestion(question);
    }
  } catch (error) {
    console.error(error);
    showQuestionMessage("保存された設問を読み込めませんでした。");
  }
}

function handleRecordSubmit(event) {
  event.preventDefault();
  window.alert("入力内容を確認しました。レコード保存は今後実装します。");
}

recordedAtInput.value = toLocalDateTimeValue(new Date());
recordForm.addEventListener("submit", handleRecordSubmit);
initializeQuestions();
