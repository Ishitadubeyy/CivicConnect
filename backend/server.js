const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;


app.get("/", (req, res) => {
  console.log("GET / request received");
  res.send("Backend is running...");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
