const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

const products = [
  { id: 1, name: 'T-Shirt' },
  { id: 2, name: 'Mug' },
  { id: 3, name: 'Cap' }
];

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/health', (req, res) => res.send('ok'));

app.listen(port, () => console.log(`products-service listening on ${port}`));