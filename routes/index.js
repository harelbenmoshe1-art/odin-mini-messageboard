const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  const messages = [
    { author: "Alex", text: "Welcome to the messageboard!" },
    { author: "Sam", text: "This is my first message." },
  ];

  res.render("index", { messages });
});

module.exports = router;
