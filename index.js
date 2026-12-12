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
  "The best error message is the one that never shows up. – Thomas Fuchs"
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