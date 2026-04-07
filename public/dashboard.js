const API = '/api';

async function fetchAll() {
  try {
    const [shopify, cb] = await Promise.all([
      fetch(`${API}/shopify/today`).then(r => r.json()),
      fetch(`${API}/clickbank/summary`).then(r => r.json())
    ]);

    const totalRevenue = parseFloat(shopify.revenue)
                       + parseFloat(cb.revenue);
    const totalOrders  = shopify.orderCount + cb.salesCount;
    const margin       = totalRevenue > 0
                       ? ((totalRevenue * 0.38)).toFixed(0) : 0;

    document.getElementById('kpi-today').textContent =
      '$' + totalRevenue.toFixed(2);
    document.getElementById('kpi-orders').textContent =
      totalOrders + ' orders';
    document.getElementById('kpi-margin').textContent =
      margin + '%';

    document.getElementById('live-badge').textContent =
      '● Updated ' + new Date().toLocaleTimeString();

  } catch(e) {
    console.error('Fetch error:', e);
  }
}

fetchAll();
setInterval(fetchAll, 60000); // refresh every 60s