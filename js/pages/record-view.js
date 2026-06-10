import { loadQuestions } from "../storage/question-storage.js";
import { loadRecords } from "../storage/record-storage.js";

const recordTable = document.querySelector("#record-table");
const tableHeading = document.querySelector("#record-table-heading");
const tableBody = document.querySelector("#record-table-body");
const viewMessage = document.querySelector("#record-view-message");
const noteHeading = document.querySelector(".record-note-heading");

const dateTimeFormatter = new Intl.DateTimeFormat("ja-JP", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function showMessage(message) {
  viewMessage.textContent = message;
  viewMessage.hidden = false;
}

function createQuestionHeading(question) {
  const heading = document.createElement("th");
  const attributeBand = document.createElement("span");
  const questionText = document.createElement("span");

  heading.className = "record-question-heading";
  heading.scope = "col";
  attributeBand.className = "record-question-attribute-band";
  attributeBand.dataset.attribute = question.attribute;
  attributeBand.setAttribute("aria-hidden", "true");
  questionText.className = "record-question-heading-text";
  questionText.textContent = question.name;
  heading.append(attributeBand, questionText);

  return heading;
}

function createAnswerCell(answer, questionName) {
  const cell = document.createElement("td");
  cell.className = "record-answer";

  if (answer === true) {
    const mark = document.createElement("span");
    mark.className = "record-answer-mark";
    mark.textContent = "●";
    mark.setAttribute("aria-label", `${questionName}: はい`);
    cell.append(mark);
  } else {
    cell.setAttribute("aria-label", `${questionName}: いいえ`);
  }

  return cell;
}

function createRecordRow(record, questions) {
  const row = document.createElement("tr");
  const dateCell = document.createElement("th");
  const noteCell = document.createElement("td");

  dateCell.className = "record-date";
  dateCell.scope = "row";
  dateCell.textContent = dateTimeFormatter.format(
    new Date(record.timestamp),
  );

  for (const [index, question] of questions.entries()) {
    row.append(createAnswerCell(record.answers[index], question.name));
  }

  noteCell.className = "record-note";
  noteCell.textContent = record.note;

  row.prepend(dateCell);
  row.append(noteCell);

  return row;
}

function renderTable(questions, records) {
  for (const question of questions) {
    tableHeading.insertBefore(
      createQuestionHeading(question),
      noteHeading,
    );
  }

  const newestRecords = [...records].sort(
    (left, right) => right.timestamp - left.timestamp,
  );

  for (const record of newestRecords) {
    tableBody.append(createRecordRow(record, questions));
  }

  recordTable.hidden = false;
}

function initializeRecordView() {
  try {
    const questions = loadQuestions();
    const records = loadRecords();

    if (questions === null || questions.length === 0) {
      showMessage(
        "保存された設問がありません。設問設定から設問を保存してください。",
      );
      return;
    }

    if (records.length === 0) {
      showMessage("保存されたレコードはありません。");
      return;
    }

    renderTable(questions, records);
  } catch (error) {
    console.error(error);
    showMessage("レコードを読み込めませんでした。");
  }
}

initializeRecordView();
