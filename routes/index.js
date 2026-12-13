const express = require("express");

const router = express.Router();
const messages = [
  { author: "Alex", text: "Welcome to the messageboard!" },
  { author: "Sam", text: "This is my first message." },
];

router.get("/", (req, res) => {
  res.render("index", { messages });
});

router.get("/new", (req, res) => {
  res.render("new", { error: null });
});

router.post("/new", (req, res) => {
  const { author: submittedAuthor, text: submittedText } = req.body ?? {};
  const author = typeof submittedAuthor === "string" ? submittedAuthor.trim() : "";
  const text = typeof submittedText === "string" ? submittedText.trim() : "";

  if (!author || !text) {
    return res
      .status(400)
      .render("new", { error: "Enter both your name and a message." });
  }

  messages.push({ author, text });
  res.redirect("/");
});

module.exports = router;
