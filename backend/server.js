const express = require("express");
const cors = require("cors");
const ecfrRoutes = require("./routes/ecfrRoutes");
const {
  fetchAndStoreData,
  fetchAndStoreWordCountData,
} = require("./services/ecfrService");

const app = express();
app.use(cors());

// Routes
app.use("/api", ecfrRoutes);

const PORT = 3000;

app.listen(PORT, async () => {
  console.log(`Server running on http://localhost:${PORT}`);

  (async () => {
    await fetchAndStoreData();
    await fetchAndStoreWordCountData();
  })();
});
