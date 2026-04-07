const express = require('express');
const router = express.Router();
const fetch = require('node-fetch');

const SHOP  = process.env.SHOPIFY_SHOP;
const TOKEN = process.env.SHOPIFY_TOKEN;
const BASE  = `https://${SHOP}/admin/api/2024-01`;

// GET /api/shopify/today
router.get('/today', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const url = `${BASE}/orders.json?status=any` +
                `&created_at_min=${today}T00:00:00` +
                `&fields=id,total_price,line_items`;

    const r = await fetch(url, {
      headers: { 'X-Shopify-Access-Token': TOKEN }
    });
    const data = await r.json();
    const orders = data.orders || [];

    const revenue = orders.reduce((sum, o) =>
      sum + parseFloat(o.total_price), 0);

    res.json({
      orderCount: orders.length,
      revenue: revenue.toFixed(2),
      orders: orders.slice(0, 10)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;