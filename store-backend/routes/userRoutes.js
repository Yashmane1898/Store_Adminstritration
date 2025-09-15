const express = require("express");
const { Op } = require("sequelize");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

const router = express.Router();

// 🏪 Get all stores with filters (name, address)
router.get("/stores", async (req, res) => {
  try {
    const { name, address } = req.query;
    let where = {};

    if (name) where.name = { [Op.like]: `%${name}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, attributes: ["id", "score"] }],
    });

    const formatted = stores.map((store) => ({
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address,
      ratingsCount: store.Ratings ? store.Ratings.length : 0,
    }));

    res.json(formatted);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stores" });
  }
});

// ⭐ User adds rating to a store
router.post("/stores/:id/rate", async (req, res) => {
  try {
    const { score, comment, userId } = req.body; // frontend kadun pathvaycha
    const storeId = req.params.id;

    if (!score || !userId) {
      return res.status(400).json({ error: "Score and userId required" });
    }

    const rating = await Rating.create({ score, comment, userId, storeId });
    res.status(201).json({ message: "Rating added successfully", rating });
  } catch (err) {
    res.status(500).json({ error: "Failed to add rating", details: err.message });
  }
});

module.exports = router;
