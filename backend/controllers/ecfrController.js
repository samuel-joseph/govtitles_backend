const ecfrService = require("../services/ecfrService");

async function getTitles(req, res) {
  const titleNumber = req.query.titleNumber
    ? parseInt(req.query.titleNumber)
    : null;
  let data = ecfrService.loadData();

  if (!data || !data.titles || data.titles.length === 0) {
    console.log("No titles yet, fetching...");
    await ecfrService.fetchAndStoreData();
    await ecfrService.fetchAndStoreWordCountData();
    data = ecfrService.loadData();
  }

  if (!data) return res.status(404).json({ error: "No data available" });

  if (titleNumber) {
    const title = data.titles.find((t) => t.number === titleNumber);
    if (!title) return res.status(404).json({ error: "Title not found" });
    return res.json([title]); // always return array
  }

  res.json(data.titles); // return all titles as array
}

async function getWordCount(req, res) {
  const titleNumber = req.query.titleNumber
    ? parseInt(req.query.titleNumber)
    : null;

  try {
    let result;

    if (titleNumber) {
      result = await ecfrService.getWordCountByNumber(titleNumber);
    } else {
      result = await ecfrService.getAllWordCounts();
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get word counts" });
  }
}

async function getHistoricalChanges(req, res) {
  const titleNumber = parseInt(req.query.titleNumber);
  if (!titleNumber)
    return res.status(400).json({ error: "titleNumber is required" });

  try {
    const result = await ecfrService.getHistoricalChanges(titleNumber);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get historical changes" });
  }
}

async function getChecksums(req, res) {
  try {
    const result = await ecfrService.getChecksums();
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to compute checksums" });
  }
}

module.exports = {
  getTitles,
  getWordCount,
  getHistoricalChanges,
  getChecksums,
};
