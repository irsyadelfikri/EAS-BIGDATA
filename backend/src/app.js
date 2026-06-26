const express = require("express");
const cors = require("cors");

const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/analytics", analyticsRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to BigCart Analytics API 🚀"
  });
});

module.exports = app;