const express = require("express");
const {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deleteAsset
} = require("../controllers/assetController");

const router = express.Router();

router.get("/", getAllAssets);
router.get("/:id", getAssetById);
router.post("/", createAsset);
router.put("/:id", updateAsset);
router.delete("/:id", deleteAsset);

module.exports = router;
