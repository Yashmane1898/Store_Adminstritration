const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sequelize = require("./config/db"); 

// Import Models
const User = require("./models/User");
const Store = require("./models/Store");
const Rating = require("./models/Rating");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const storeRoutes = require("./routes/storeRoutes");
const storeOwnerRoutes = require("./routes/storeOwner");
app.use("/api/storeowner", storeOwnerRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple test route
app.get("/", (req, res) => {
  res.send("Backend server is running ");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/stores", storeRoutes);

// Database connection + sync
sequelize.authenticate()
  .then(() => {
    console.log("Database connected successfully!");
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log("Tables synced successfully!");
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!", error: err.message });
});

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
