const { Router } = require('express');
const router = Router();

router.get('/today', async (req, res) => {
  res.json({ orderCount: 0, revenue: '0.00' });
});

module.exports = router;