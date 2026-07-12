const baseUrl = 'http://localhost:5000/api';
const endpoints = [
  { label: 'health', path: '/health' },
  { label: 'vehicles', path: '/vehicles' },
  { label: 'drivers', path: '/drivers' },
  { label: 'trips', path: '/trips' },
  { label: 'maintenance', path: '/maintenance' },
  { label: 'fuel', path: '/fuel' },
  { label: 'expenses', path: '/expenses' },
  { label: 'reports-dashboard', path: '/reports/dashboard' },
  { label: 'reports-vehicle-roi', path: '/reports/vehicle-roi' },
  { label: 'reports-fuel-efficiency', path: '/reports/fuel-efficiency' },
  { label: 'reports-monthly-summary', path: '/reports/monthly-summary' }
];

async function run() {
  for (const endpoint of endpoints) {
    const url = endpoint.path.startsWith('/health') ? 'http://localhost:5000/health' : baseUrl + endpoint.path;
    try {
      const res = await fetch(url, { method: 'GET' });
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }
      console.log(`=== ${endpoint.label} ===`);
      console.log('status:', res.status);
      console.log('body:', JSON.stringify(data, null, 2));
    } catch (error) {
      console.log(`=== ${endpoint.label} ===`);
      console.log('error:', error.message);
    }
    console.log('');
  }
}

run().catch(err => {
  console.error('RUN ERROR', err);
  process.exit(1);
});
