import { createQuestion } from "../models/question.js";
import { createRecord } from "../models/record.js";

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

const SAMPLE_QUESTIONS = [
  {
    id: "sample-question-slept-well",
    name: "よく眠れた",
    attribute: "good",
  },
  {
    id: "sample-question-appetite",
    name: "食欲がある",
    attribute: "good",
  },
  {
    id: "sample-question-tired",
    name: "疲れを感じる",
    attribute: "warning",
  },
  {
    id: "sample-question-headache",
    name: "頭痛がある",
    attribute: "bad",
  },
  {
    id: "sample-question-exercise",
    name: "軽く運動した",
    attribute: "coping",
  },
  {
    id: "sample-question-relaxed",
    name: "ゆっくり休めた",
    attribute: "coping",
  },
];

const SAMPLE_RECORDS = [
  {
    daysAgo: 0,
    answers: [true, true, false, false, true, true],
    note: "散歩をして気分転換できた。",
  },
  {
    daysAgo: 1,
    answers: [false, true, true, false, false, true],
    note: "少し疲れたので早めに休んだ。",
  },
  {
    daysAgo: 2,
    answers: [true, true, false, false, true, false],
    note: "",
  },
  {
    daysAgo: 3,
    answers: [false, false, true, true, false, true],
    note: "午後から頭痛があった。",
  },
  {
    daysAgo: 4,
    answers: [true, true, false, false, false, true],
    note: "落ち着いて過ごせた。",
  },
  {
    daysAgo: 5,
    answers: [true, true, true, false, true, false],
    note: "",
  },
  {
    daysAgo: 6,
    answers: [false, true, true, false, false, true],
    note: "睡眠時間が短かった。",
  },
];

/**
 * @param {Date} baseDate
 * @returns {{
 *   questions: import("../models/question.js").Question[],
 *   records: import("../models/record.js").HealthRecord[]
 * }}
 */
export function createSampleData(baseDate = new Date()) {
  const sampleTime = new Date(baseDate);
  sampleTime.setHours(20, 0, 0, 0);

  return {
    questions: SAMPLE_QUESTIONS.map((question) =>
      createQuestion(question),
    ),
    records: SAMPLE_RECORDS.map((record) =>
      createRecord({
        timestamp:
          sampleTime.getTime() - record.daysAgo * DAY_IN_MILLISECONDS,
        answers: [...record.answers],
        note: record.note,
      }),
    ),
  };
}
