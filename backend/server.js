const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const projectRoutes = require("./routes/projectRoutes");
const userRoutes = require("./routes/userRoutes");
require("dotenv").config();
const app = express();
// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/projects",projectRoutes);
app.use("/api/users", userRoutes);
// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("Cinema Collaboration Hub API Running 🚀");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});