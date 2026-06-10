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
    id: "sample-question-positive",
    name: "前向きな気分だった",
    attribute: "good",
  },
  {
    id: "sample-question-concentrated",
    name: "集中して過ごせた",
    attribute: "good",
  },
  {
    id: "sample-question-tired",
    name: "疲れを感じる",
    attribute: "warning",
  },
  {
    id: "sample-question-anxious",
    name: "不安を感じた",
    attribute: "warning",
  },
  {
    id: "sample-question-irritated",
    name: "いらいらした",
    attribute: "warning",
  },
  {
    id: "sample-question-headache",
    name: "頭痛がある",
    attribute: "bad",
  },
  {
    id: "sample-question-stomachache",
    name: "腹痛がある",
    attribute: "bad",
  },
  {
    id: "sample-question-dizzy",
    name: "めまいがある",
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
  {
    id: "sample-question-medication",
    name: "薬を飲んだ",
    attribute: "coping",
  },
  {
    id: "sample-question-consulted",
    name: "誰かに相談した",
    attribute: "coping",
  },
  {
    id: "sample-question-bathed",
    name: "入浴して温まった",
    attribute: "coping",
  },
];

const SAMPLE_RECORDS = [
  {
    daysAgo: 0,
    answers: [
      true, true, true, true, false, false, false, false, false, false,
      true, true, false, false, true,
    ],
    note: "散歩をして気分転換できた。",
  },
  {
    daysAgo: 1,
    answers: [
      false, true, false, false, true, true, true, false, false, false,
      false, true, false, true, true,
    ],
    note: "少し疲れたので早めに休んだ。",
  },
  {
    daysAgo: 2,
    answers: [
      true, true, true, true, false, false, false, false, false, false,
      true, false, false, false, true,
    ],
    note: "",
  },
  {
    daysAgo: 3,
    answers: [
      false, false, false, false, true, true, false, true, false, false,
      false, true, true, true, false,
    ],
    note: "午後から頭痛があった。",
  },
  {
    daysAgo: 4,
    answers: [
      true, true, true, true, false, false, false, false, false, false,
      false, true, false, false, true,
    ],
    note: "落ち着いて過ごせた。",
  },
  {
    daysAgo: 5,
    answers: [
      true, true, true, false, true, false, true, false, false, false,
      true, false, false, true, true,
    ],
    note: "",
  },
  {
    daysAgo: 6,
    answers: [
      false, true, false, false, true, true, true, false, true, false,
      false, true, false, true, false,
    ],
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
