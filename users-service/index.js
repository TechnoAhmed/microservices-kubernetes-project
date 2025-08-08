const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

const users = [
  { id: 1, name: 'Ahmed' },
  { id: 2, name: 'Neymar' },
  { id: 3, name: 'Ronaldo' }
];

app.get('/users', (req, res) => {
  res.json(users);
});

app.get('/health', (req, res) => res.send('ok'));

app.listen(port, () => console.log(`users-service listening on ${port}`));