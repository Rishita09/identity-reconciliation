const express = require("express");
const { PrismaClient } = require("@prisma/client");
require("dotenv").config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/ping", (req, res) => {
  res.json({ message: "pinging" });
});

app.listen(PORT, () => {
  console.log(`Server running on PORT: ${PORT}`);
});
