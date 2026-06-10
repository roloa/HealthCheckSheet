/**
 * @typedef {Object} HealthRecord
 * @property {number} timestamp
 * @property {boolean[]} answers
 * @property {string} note
 */

/**
 * @param {Partial<HealthRecord>} record
 * @returns {HealthRecord}
 */
export function createRecord({
  timestamp = Date.now(),
  answers = [],
  note = "",
} = {}) {
  return {
    timestamp,
    answers,
    note,
  };
}
