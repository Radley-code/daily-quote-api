const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Code is like humor. When you have to explain it, it’s bad. – Cory House",
  "First, solve the problem. Then, write the code. – John Johnson",
  "Experience is the name everyone gives to their mistakes. – Oscar Wilde",
  "In order to be irreplaceable, one must always be different. – Coco Chanel",
  "Simplicity is the soul of efficiency. – Austin Freeman",
  "Make it work, make it right, make it fast. – Kent Beck",
  "The best error message is the one that never shows up. – Thomas Fuchs",
  "Any fool can write code that a computer can understand. Good programmers write code that humans can understand. – Martin Fowler",
  "Programming isn't about what you know; it's about what you can figure out. – Chris Pine",
  "The most disastrous thing that you can ever learn is your first programming language. – Alan Kay",
  "Talk is cheap. Show me the code. – Linus Torvalds",
  "Programs must be written for people to read, and only incidentally for machines to execute. – Harold Abelson",
  "The function of good software is to make the complex appear to be simple. – Grady Booch",
  "Before software can be reusable it first has to be usable. – Ralph Johnson"
];

app.get('/', (req, res) => {
  res.json({
    message: "Welcome to Daily Quote API",
    endpoints: {
      random: "/quote",
      all: "/quotes"
    }
  });
});

app.get('/quote', (req, res) => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  res.json({ quote: randomQuote });
});

app.get('/quotes', (req, res) => {
  res.json({ quotes });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});