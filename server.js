require("dotenv").config();

const express = require('express');
const app = express();
const PORT = process.env.PORT;

server static files
app.use(express.json());

app.get('/', (req, res) => {
  res.send("My Week 2 API");
});

app.post('/user', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "Name and email required" });
  }

  res.json({ message: `Hello, ${name}` });
});

app.get('/user/:id', (req, res) => {
  const id = req.params.id;
  res.json({ id });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});