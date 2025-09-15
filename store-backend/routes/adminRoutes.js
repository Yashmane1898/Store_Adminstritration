const express = require("express");
const { Op } = require("sequelize");
const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

const router = express.Router();

// 📊 Get Stats
router.get("/stats", async (req, res) => {
  try {
    const users = await User.count();
    const stores = await Store.count();
    const ratings = await Rating.count();
    res.json({ users, stores, ratings });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// 👤 Add User
router.post("/users", async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const user = await User.create({ name, email, password, address, role });
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(500).json({ error: "Failed to create user", details: err.message });
  }
});

// 👥 Get Users + Filters
router.get("/users", async (req, res) => {
  try {
    const { name, email, address, role } = req.query;
    let where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (role) where.role = role;

    const users = await User.findAll({ where });
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

// 🏪 Add Store
router.post("/stores", async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    let owner = null;
    if (ownerId) {
      owner = await User.findByPk(ownerId);
      if (!owner || owner.role !== "store_owner") {
        return res.status(400).json({ error: "Invalid owner (must be store_owner)" });
      }
    }

    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: "Store created successfully", store });
  } catch (err) {
    res.status(500).json({ error: "Failed to create store", details: err.message });
  }
});

// 🏪 Get Stores + Filters + Ratings
router.get("/stores", async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.query;
    let where = {};
    if (name) where.name = { [Op.like]: `%${name}%` };
    if (email) where.email = { [Op.like]: `%${email}%` };
    if (address) where.address = { [Op.like]: `%${address}%` };
    if (ownerId) where.ownerId = ownerId;

    const stores = await Store.findAll({
      where,
      include: [{ model: Rating, attributes: ["id", "score", "comment"] }],
    });

    const formatted = stores.map((store) => {
      const ratings = store.Ratings || [];
      const avgRating =
        ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.score, 0) / ratings.length).toFixed(1)
          : null;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
        ratingsCount: ratings.length,
        averageRating: avgRating,
      };
    });

    res.json(formatted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch stores" });
  }
});

module.exports = router;
