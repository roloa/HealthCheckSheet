import { createRecord } from "../models/record.js";
import { loadQuestions } from "../storage/question-storage.js";
import { addRecord } from "../storage/record-storage.js";

const recordForm = document.querySelector("#record-form");
const recordedAtInput = document.querySelector("#recorded-at");
const recordNoteInput = document.querySelector("#record-note");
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

  const timestamp = new Date(recordedAtInput.value).getTime();
  const answers = Array.from(
    questionList.querySelectorAll('input[type="checkbox"]'),
    (checkbox) => checkbox.checked,
  );
  const record = createRecord({
    timestamp,
    answers,
    note: recordNoteInput.value,
  });

  try {
    addRecord(record);
    recordForm.reset();
    recordedAtInput.value = toLocalDateTimeValue(new Date());
    window.alert("レコードを保存しました。");
  } catch (error) {
    console.error(error);
    window.alert("レコードを保存できませんでした。");
  }
}

recordedAtInput.value = toLocalDateTimeValue(new Date());
recordForm.addEventListener("submit", handleRecordSubmit);
initializeQuestions();
