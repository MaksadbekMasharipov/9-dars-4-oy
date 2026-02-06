const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.use(express.static("public"));

const foods = [
  { name: "Cheeseburger", price: 25000 },
  { name: "Hot Dog", price: 18000 },
  { name: "Pizza", price: 45000 },
  { name: "French Fries", price: 15000 }
];

app.get("/", (req, res) => {
  res.render("index", { foods });
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
