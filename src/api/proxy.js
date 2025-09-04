const express = require('express');
const cors = require('cors');
const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;

const app = express();
const port = 3001;

app.use(cors());

const api = new WooCommerceRestApi({
  url: "https://graphixtent.com/devonjenkin/",
  consumerKey: "ck_dddf926f1321739bb7ea9bc591ad544d20c690e8",
  consumerSecret: "cs_0beaabadae33fabd42b504c3cafd9b6ffb7d2280",
  version: "wc/v3"
});

app.get('/api/products', async (req, res) => {
  try {
    const response = await api.get('products', req.query);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const response = await api.get(`products/${req.params.id}`);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Proxy server listening at http://localhost:${port}`);
});
