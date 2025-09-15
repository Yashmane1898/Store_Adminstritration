const express = require("express");
const Store = require("../models/Store");

const router = express.Router();

// Get all stores
router.get("/", async (req, res) => {
  try {
    const stores = await Store.findAll();
    res.json(stores);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stores" });
  }
});

// Add new store
router.post("/", async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.json(store);
  } catch (err) {
    res.status(500).json({ error: "Failed to create store" });
  }
});

module.exports = router;
