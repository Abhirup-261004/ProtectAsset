const assets = require("../data/assets");

// Return every asset from the array.
const getAllAssets = (req, res) => {
  res.json(assets);
};

// Return one asset using the id from the URL.
const getAssetById = (req, res) => {
  const id = Number(req.params.id);
  const asset = assets.find((item) => item.id === id);

  if (!asset) {
    return res.status(404).json({ message: "Asset not found" });
  }

  res.json(asset);
};

// Create a new asset and push it into the array.
const createAsset = (req, res) => {
  const { title, description, assetType, platform, status, sourceUrl, notes, lastCheckedAt } =
    req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  const newAsset = {
    id: assets.length ? assets[assets.length - 1].id + 1 : 1,
    title,
    description,
    assetType: assetType || "Image",
    platform: platform || "Website",
    status: status || "Under Review",
    sourceUrl: sourceUrl || "",
    notes: notes || "",
    lastCheckedAt: lastCheckedAt || ""
  };

  assets.push(newAsset);
  res.status(201).json(newAsset);
};

// Update an existing asset.
const updateAsset = (req, res) => {
  const id = Number(req.params.id);
  const { title, description, assetType, platform, status, sourceUrl, notes, lastCheckedAt } =
    req.body;
  const asset = assets.find((item) => item.id === id);

  if (!asset) {
    return res.status(404).json({ message: "Asset not found" });
  }

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  asset.title = title;
  asset.description = description;
  asset.assetType = assetType || "Image";
  asset.platform = platform || "Website";
  asset.status = status || "Under Review";
  asset.sourceUrl = sourceUrl || "";
  asset.notes = notes || "";
  asset.lastCheckedAt = lastCheckedAt || "";

  res.json(asset);
};

// Delete an asset by id.
const deleteAsset = (req, res) => {
  const id = Number(req.params.id);
  const assetIndex = assets.findIndex((item) => item.id === id);

  if (assetIndex === -1) {
    return res.status(404).json({ message: "Asset not found" });
  }

  const deletedAsset = assets.splice(assetIndex, 1);
  res.json({
    message: "Asset deleted successfully",
    asset: deletedAsset[0]
  });
};

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset
};
