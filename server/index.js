require('dotenv').config();

const express   = require('express');
const cors      = require('cors');
const app       = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api/shopify',   require('./routes/shopify'));
app.use('/api/amazon',    require('./routes/amazon'));
app.use('/api/clickbank', require('./routes/clickbank'));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', time: new Date() }));

app.listen(process.env.PORT || 3000, () => {
  console.log('✓ Running on http://localhost:3000');
});