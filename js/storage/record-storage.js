const STORAGE_KEY = "health-check-sheet:records";

/**
 * @returns {import("../models/record.js").HealthRecord[]}
 */
export function loadRecords() {
  const storedValue = localStorage.getItem(STORAGE_KEY);

  if (storedValue === null) {
    return [];
  }

  const records = JSON.parse(storedValue);

  if (!Array.isArray(records)) {
    throw new TypeError("保存されたレコードデータが配列ではありません。");
  }

  return records;
}

/**
 * @param {import("../models/record.js").HealthRecord[]} records
 */
export function saveRecords(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("保存するレコードデータが配列ではありません。");
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

/**
 * @param {import("../models/record.js").HealthRecord} record
 */
export function addRecord(record) {
  const records = loadRecords();
  records.push(record);
  saveRecords(records);
}

export function clearRecords() {
  localStorage.removeItem(STORAGE_KEY);
}
