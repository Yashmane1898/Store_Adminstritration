const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");

// Dummy data for now
let storeOwners = [
  {
    id: 1,
    name: "John's Store",
    email: "john@example.com",
    password: "$2b$10$0WzN7t0OIV8J6s..yZ5T5uVJq5/ohYV0eF5X/s/6EHKXcP.5r0R5i", // "123456"
    address: "123 Main Street",
  },
];

let ratings = [
  { id: 1, storeOwnerId: 1, userName: "Alice", userEmail: "alice@example.com", score: 4, comment: "Great store!" },
  { id: 2, storeOwnerId: 1, userName: "Bob", userEmail: "bob@example.com", score: 5, comment: "Excellent!" },
];

// ---------------- ROUTES ---------------- //

// GET store info + ratings for dashboard
router.get("/:id/dashboard", (req, res) => {
  const { id } = req.params;
  const store = storeOwners.find((s) => s.id === parseInt(id));
  if (!store) return res.status(404).json({ message: "Store owner not found" });

  const storeRatings = ratings.filter((r) => r.storeOwnerId === parseInt(id));
  const avgRating =
    storeRatings.length > 0
      ? storeRatings.reduce((sum, r) => sum + r.score, 0) / storeRatings.length
      : null;

  res.json({
    store: { ...store, averageRating: avgRating },
    ratings: storeRatings,
  });
});

// PUT update password
router.put("/:id/update-password", async (req, res) => {
  const { id } = req.params;
  const { oldPassword, newPassword } = req.body;

  const storeOwner = storeOwners.find((s) => s.id === parseInt(id));
  if (!storeOwner) return res.status(404).json({ message: "Store owner not found" });

  const isMatch = await bcrypt.compare(oldPassword, storeOwner.password);
  if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

  const hashedPassword = await bcrypt.hash(newPassword, 10);
  storeOwner.password = hashedPassword;

  res.status(200).json({ message: "Password updated successfully" });
});

module.exports = router;
