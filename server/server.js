const express = require("express");
const cors = require("cors");
const assetRoutes = require("./routes/assetRoutes");

const app = express();
const PORT = 5000;
const HOST = "127.0.0.1";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("protectAsset API is running");
});

app.use("/api/assets", assetRoutes);

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
