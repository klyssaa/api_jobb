require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Route autentikasi
const authRoutes = require("./routes/authRoutes");
app.use("/", authRoutes);

// Route home
app.get("/", (req, res) => {
  res.json({ message: "OpenJob API is running" });
});

// Error handler (opsional)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
