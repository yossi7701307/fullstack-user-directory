const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;
const API_URL = process.env.EXTERNAL_API_URL;

app.use(cors());

app.get("/api/users", async (req, res) => {
  try {
    const response = await axios.get(API_URL);
    res.json(response.data);
  } catch (error) {
    console.error("Error fetching data from external API:", error.message);
    res.status(500).json({ message: "שגיאת שרת פנימית בהבאת הנתונים" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
