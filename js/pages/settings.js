import { createSampleData } from "../data/sample-data.js";
import {
  clearQuestions,
  saveQuestions,
} from "../storage/question-storage.js";
import {
  clearRecords,
  saveRecords,
} from "../storage/record-storage.js";

const deleteAllDataButton = document.querySelector(
  "#delete-all-data-button",
);
const loadSampleDataButton = document.querySelector(
  "#load-sample-data-button",
);

function handleLoadSampleData() {
  const shouldOverwrite = window.confirm(
    "現在の設問とレコードをサンプルデータで上書きします。\n" +
      "元のデータには戻せません。上書きしますか？",
  );

  if (!shouldOverwrite) {
    return;
  }

  try {
    const sampleData = createSampleData();
    saveQuestions(sampleData.questions);
    saveRecords(sampleData.records);
    window.alert("サンプルデータで上書きしました。");
  } catch (error) {
    console.error(error);
    window.alert("サンプルデータを保存できませんでした。");
  }
}

function handleDeleteAllData() {
  const shouldDelete = window.confirm(
    "保存されている設問とレコードをすべて削除します。\n" +
      "この操作は元に戻せません。削除しますか？",
  );

  if (!shouldDelete) {
    return;
  }

  try {
    clearQuestions();
    clearRecords();
    window.alert("すべてのデータを削除しました。");
  } catch (error) {
    console.error(error);
    window.alert("データを削除できませんでした。");
  }
}

loadSampleDataButton.addEventListener("click", handleLoadSampleData);
deleteAllDataButton.addEventListener("click", handleDeleteAllData);
