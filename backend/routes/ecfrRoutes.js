const express = require("express");
const router = express.Router();
const ecfrController = require("../controllers/ecfrController");

// Raw titles
router.get("/analysis/titles", ecfrController.getTitles);
// Word count analysis (all or single title)
router.get("/analysis/wordcount", ecfrController.getWordCount);
// Historical changes for a title
router.get("/analysis/historical", ecfrController.getHistoricalChanges);
// Checksum analysis (all titles)
router.get("/analysis/checksum", ecfrController.getChecksums);

module.exports = router;
