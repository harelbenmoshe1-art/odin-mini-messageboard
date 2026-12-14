const express = require("express");

const router = express.Router();
const messages = [
  {
    id: "1",
    author: "Alex",
    text: "Welcome to the messageboard!",
    added: new Date(),
  },
  {
    id: "2",
    author: "Sam",
    text: "This is my first message.",
    added: new Date(),
  },
];
let nextMessageId = 3;

router.get("/", (req, res) => {
  res.render("index", { messages });
});

router.get("/messages/:messageId", (req, res) => {
  const message = messages.find(({ id }) => id === req.params.messageId);

  if (!message) {
    return res.status(404).send("Message not found");
  }

  res.render("message", { message });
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

  messages.push({ id: String(nextMessageId++), author, text, added: new Date() });
  res.redirect("/");
});

module.exports = router;
