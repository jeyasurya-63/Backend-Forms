const express = require("express");
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");
app.use(cors());
app.use(bodyParser.json());

const users = [];

app.post("/Signup", (req, res) => {
  const { username, password } = req.body;

  users.push({ username, password });
  res.json({ message: "Signup successful" });
});

app.post("/Login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (user) {
    res.json({ success: true, message: "Login successful!" });
  } else {
    res.json({ success: false, message: "Invalid username or Password" });
  }
});

app.listen(5000, () => console.log("server running on port 5000"));
