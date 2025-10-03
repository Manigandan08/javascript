const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("Hello World");
});
app.listen(8082, () => {
  console.log("Server is listening on port 3000");
});

app.get("/data", (req, res) => {
  res.json([
    {
      name: "John",
      age: 30,
      city: "New York",
    },
    {
      name: "Jane",
      age: 25,
      city: "San Francisco",
    },
    {
      name: "Mike",
      age: 32,
      city: "Chicago",
    },
  ]);
});

app.get("/data/:val", (req, res) => {
  const age = parseInt(req.params.val);
  const filteredData = [
    {
      name: "John",
      age: 30,
      city: "New York",
    },
    { name: "Jane", age: 25, city: "San Francisco" },
    { name: "Mike", age: 32, city: "Chicago" },
  ].filter((item) => item.age === age);
  res.json(filteredData);
});
