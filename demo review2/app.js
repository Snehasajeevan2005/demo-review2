const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello Sneha 🚀 from Azure Web App + Docker + Terraform!");
});

app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
