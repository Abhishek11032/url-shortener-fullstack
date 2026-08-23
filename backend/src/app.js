const express = require("express");
const cors = require("cors");
const prisma = require("./config/prisma");
const authRoutes = require("./routes/auth.routes");
const linkRoutes = require("./routes/link.routes");
const errorHandler = require(
  "./middleware/error.middleware"
);
const {
  redirectToOriginalUrl,
} = require("./controllers/link.controller");

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://url-shortener-fullstack-mu.vercel.app",
    ],
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);

    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/links", linkRoutes);
app.get("/:shortCode", redirectToOriginalUrl);
app.use(errorHandler);

module.exports = app;