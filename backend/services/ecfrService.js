const fs = require("fs");
const path = require("path");
const axios = require("axios");
const {
  countWords,
  countSentences,
  countParagraphs,
  averageSentenceLength,
} = require("../utils/helpers");
const crypto = require("crypto");

const DATA_FILE = path.join(__dirname, "..", "data.json");

// Load data.json (returns empty structure if missing)
function loadData() {
  if (!fs.existsSync(DATA_FILE)) return { titles: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
}

// Save data.json
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

// Fetch metadata (only if new titles appear)
async function fetchAndStoreData() {
  try {
    const response = await axios.get(
      "https://www.ecfr.gov/api/versioner/v1/titles.json"
    );

    const existing = loadData();
    const existingNumbers = new Set(existing.titles.map((t) => t.number));

    const mergedTitles = [
      ...existing.titles,
      ...response.data.titles
        .filter((t) => !existingNumbers.has(t.number))
        .map((t) => ({ ...t, historicalChanges: {} })),
    ];

    saveData({ titles: mergedTitles });
    return mergedTitles;
  } catch (err) {
    console.error("Error fetching metadata:", err.message);
  }
}

async function fetchAndStoreWordCountData(limit = 10) {
  const data = loadData();
  if (!data || !data.titles)
    throw new Error("No titles available in data.json");

  let updated = [...data.titles];

  const toProcess = updated.filter((t) => !t.wordCount).slice(0, limit);

  for (const title of toProcess) {
    if (title.reserved) continue;

    try {
      const url = `https://www.ecfr.gov/api/versioner/v1/full/${title.latest_amended_on}/title-${title.number}.xml`;
      const response = await axios.get(url);

      const dates = [
        title.latest_amended_on,
        title.latest_issue_date,
        title.up_to_date_as_of,
      ].filter(Boolean);

      const wordCountsByDate = {};
      for (const date of dates) {
        try {
          const histUrl = `https://www.ecfr.gov/api/versioner/v1/full/${date}/title-${title.number}.xml`;
          const resp = await axios.get(histUrl);
          wordCountsByDate[date] = countWords(resp.data);
        } catch (err) {
          console.warn(
            `Failed to fetch Title ${title.number} (${title.name}) for ${date}: ${err.message}`
          );
          wordCountsByDate[date] = 0;
        }
      }
      const sortedDates = Object.keys(wordCountsByDate).sort(
        (a, b) => new Date(a).getTime() - new Date(b).getTime()
      );

      const historicalChanges = {};
      for (let i = 1; i < sortedDates.length; i++) {
        const prev = sortedDates[i - 1];
        const curr = sortedDates[i];
        historicalChanges[`${prev} to ${curr}`] =
          wordCountsByDate[curr] - wordCountsByDate[prev];
      }
      const checksum = crypto
        .createHash("sha256")
        .update(response.data)
        .digest("hex");

      consoole.log(
        `Checksum for Title ${title.number} (${title.name}): ${checksum}`
      );

      updated = updated.map((t) =>
        t.number === title.number
          ? {
              ...t,
              wordCount: countWords(response.data),
              avgSentenceLength: averageSentenceLength(response.data),
              paragraphCount: countParagraphs(response.data),
              sentenceCount: countSentences(response.data),
              historicalChanges,
              checksum,
            }
          : t
      );
    } catch (err) {
      console.warn(
        `Skipping Title ${title.number} (${title.name}): ${err.message}`
      );
    }
  }

  saveData({ titles: updated });
}

function getAllWordCounts() {
  const data = loadData();
  if (!data || !data.titles) return [];

  return data.titles.map((t) => ({
    name: t.name,
    wordCount: t.wordCount || 0,
  }));
}

function getWordCountByNumber(titleNumber) {
  const data = loadData();
  if (!data || !data.titles) return null;

  const title = data.titles.find((t) => t.number === titleNumber);
  if (!title) return null;

  return {
    name: title.name,
    wordCount: title.wordCount || 0,
  };
}

function getHistoricalChanges(titleNumber) {
  const data = loadData();
  if (!data || !data.titles) return null;

  const title = data.titles.find((t) => t.number === titleNumber);
  if (!title) return null;

  return {
    name: title.name,
    historicalChanges: title.historicalChanges || {},
  };
}

function getChecksums() {
  const data = loadData();
  if (!data || !data.titles) return [];

  const crypto = require("crypto");
  return data.titles.map((t) => {
    const hash = crypto.createHash("sha256");
    hash.update(t.name + (t.wordCount || 0));
    return {
      name: t.name,
      checksum: hash.digest("hex"),
    };
  });
}

module.exports = {
  fetchAndStoreData,
  fetchAndStoreWordCountData,
  loadData,
  getAllWordCounts,
  getWordCountByNumber,
  getHistoricalChanges,
  getChecksums,
};
