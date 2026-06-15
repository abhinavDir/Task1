
const express = require("express");





const connectDB = require("./config/db");

const app = express();

require("dotenv").config();
connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Task API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});