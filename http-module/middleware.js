const express = require("express");
const app = express();

const middleware = (req, res, next) => {
  console.log("middleware executed ");
  next();
};

app.use(middleware);
app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/about", (req, res) => {
  res.send("about page");
});

app.get("/contact", (req, res) => {
  res.send("Contact page");
});

app.listen(8082, () => {
  console.log("Server is listening on port 3000");
});
