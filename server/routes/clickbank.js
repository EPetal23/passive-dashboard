const express = require('express');
const router = express.Router();
const sales = []; // In production, use a real database

// ClickBank sends POST to this URL on every sale
router.post('/webhook', (req, res) => {
  const { totalOrderAmount, transactionType,
          cbOrderId } = req.body;

  if (transactionType === 'SALE') {
    sales.push({
      id: cbOrderId,
      amount: parseFloat(totalOrderAmount),
      time: new Date()
    });
    console.log(`New ClickBank sale: $${totalOrderAmount}`);
  }

  res.sendStatus(200); // Always respond 200 or CB retries
});

// GET /api/clickbank/summary
router.get('/summary', (req, res) => {
  const today = sales.filter(s => {
    const d = new Date(s.time);
    return d.toDateString() === new Date().toDateString();
  });
  const total = today.reduce((sum, s) => sum + s.amount, 0);
  res.json({ salesCount: today.length, revenue: total.toFixed(2) });
});

module.exports = router;