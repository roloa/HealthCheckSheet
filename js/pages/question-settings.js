import {
  createQuestion,
  QUESTION_ATTRIBUTES,
} from "../models/question.js";
import {
  loadQuestions,
  saveQuestions,
} from "../storage/question-storage.js";

let questions = [
  createQuestion({
    name: "気分が良い",
    attribute: "good",
  }),
  createQuestion({
    name: "食事をとった",
    attribute: "coping",
  }),
  createQuestion({
    name: "少し疲れている",
    attribute: "warning",
  }),
];

const questionList = document.querySelector("#question-list");
const questionItemTemplate = document.querySelector(
  "#question-item-template",
);
const addQuestionButton = document.querySelector(
  "#add-question-button",
);
const loadQuestionsButton = document.querySelector(
  "#load-questions-button",
);
const saveQuestionsButton = document.querySelector(
  "#save-questions-button",
);
const sortQuestionsButton = document.querySelector(
  "#sort-questions-button",
);

function createAttributeOptions(selectElement) {
  for (const attribute of QUESTION_ATTRIBUTES) {
    const option = document.createElement("option");
    option.value = attribute;
    option.textContent = attribute;
    selectElement.append(option);
  }
}

function renderQuestion(question) {
  const fragment = questionItemTemplate.content.cloneNode(true);
  const questionItem = fragment.querySelector(".question-item");
  const nameLabel = fragment.querySelector(".question-name label");
  const nameInput = fragment.querySelector(".question-name input");
  const attributeLabel = fragment.querySelector(
    ".question-attribute label",
  );
  const attributeSelect = fragment.querySelector(
    ".question-attribute select",
  );

  const nameInputId = `${question.id}-name`;
  const attributeSelectId = `${question.id}-attribute`;

  questionItem.dataset.questionId = question.id;
  nameLabel.htmlFor = nameInputId;
  nameInput.id = nameInputId;
  nameInput.value = question.name;
  attributeLabel.htmlFor = attributeSelectId;
  attributeSelect.id = attributeSelectId;

  createAttributeOptions(attributeSelect);
  attributeSelect.value = question.attribute;

  questionList.append(fragment);
}

function readQuestionsFromView() {
  questions = Array.from(
    questionList.querySelectorAll(".question-item"),
    (questionItem) => {
      const nameInput = questionItem.querySelector(
        ".question-name input",
      );
      const attributeSelect = questionItem.querySelector(
        ".question-attribute select",
      );

      return createQuestion({
        id: questionItem.dataset.questionId,
        name: nameInput.value,
        attribute: attributeSelect.value,
      });
    },
  );
}

function renderQuestions() {
  questionList.replaceChildren();

  for (const question of questions) {
    renderQuestion(question);
  }
}

function addQuestion() {
  readQuestionsFromView();

  const newQuestion = createQuestion();
  questions.push(newQuestion);
  renderQuestions();

  document.querySelector(`#${newQuestion.id}-name`).focus();
}

function deleteQuestion(questionId) {
  readQuestionsFromView();
  questions = questions.filter(
    (question) => question.id !== questionId,
  );
  renderQuestions();
}

function sortQuestionsByAttribute() {
  readQuestionsFromView();

  questions = questions
    .map((question, index) => ({ question, index }))
    .sort((left, right) => {
      const leftOrder = QUESTION_ATTRIBUTES.indexOf(
        left.question.attribute,
      );
      const rightOrder = QUESTION_ATTRIBUTES.indexOf(
        right.question.attribute,
      );
      const attributeOrder = leftOrder - rightOrder;

      return attributeOrder || left.index - right.index;
    })
    .map(({ question }) => question);

  renderQuestions();
}

function handleQuestionListClick(event) {
  const deleteButton = event.target.closest(".button-delete");

  if (!deleteButton) {
    return;
  }

  const questionItem = deleteButton.closest(".question-item");
  deleteQuestion(questionItem.dataset.questionId);
}

function handleSaveQuestions() {
  try {
    readQuestionsFromView();
    saveQuestions(questions);
    window.alert("設問を保存しました。");
  } catch (error) {
    console.error(error);
    window.alert("設問を保存できませんでした。");
  }
}

function applyStoredQuestions(storedQuestions) {
  questions = storedQuestions.map((question) =>
    createQuestion(question),
  );
  renderQuestions();
}

function handleLoadQuestions() {
  try {
    const storedQuestions = loadQuestions();

    if (storedQuestions === null) {
      window.alert("保存された設問はありません。");
      return;
    }

    applyStoredQuestions(storedQuestions);
    window.alert("設問を読み込みました。");
  } catch (error) {
    console.error(error);
    window.alert("設問を読み込めませんでした。");
  }
}

function initializeQuestions() {
  try {
    const storedQuestions = loadQuestions();

    if (storedQuestions !== null) {
      applyStoredQuestions(storedQuestions);
      return;
    }
  } catch (error) {
    console.error(error);
    window.alert(
      "保存された設問を読み込めなかったため、サンプルを表示します。",
    );
  }

  renderQuestions();
}

addQuestionButton.addEventListener("click", addQuestion);
questionList.addEventListener("click", handleQuestionListClick);
saveQuestionsButton.addEventListener("click", handleSaveQuestions);
loadQuestionsButton.addEventListener("click", handleLoadQuestions);
sortQuestionsButton.addEventListener(
  "click",
  sortQuestionsByAttribute,
);

initializeQuestions();
