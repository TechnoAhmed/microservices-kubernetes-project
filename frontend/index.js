const express = require('express');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 8080;

// In-cluster DNS names (same namespace) — defaults can be overridden with env vars
const USERS_URL = process.env.USERS_URL || 'http://users-service:8080/users';
const PRODUCTS_URL = process.env.PRODUCTS_URL || 'http://products-service:8080/products';

app.get('/', async (req, res) => {
  try {
    const [u, p] = await Promise.all([axios.get(USERS_URL), axios.get(PRODUCTS_URL)]);
    res.json({ users: u.data, products: p.data });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.send('ok'));

app.listen(port, () => console.log(`frontend listening on ${port}`));