const express = require('express');
const app = express();
app.use(express.json());

const orders = new Map();
let counter = 1000;

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Create order
app.post('/api/orders', (req, res) => {
  if (req.body.simulateError) {
    return res.status(500).json({ error: 'Simulated ERP failure' });
  }
  const erpId = 'ERP-' + (++counter);
  const order = { erpId, ...req.body, createdAt: new Date().toISOString() };
  orders.set(erpId, order);
  res.status(201).json(order);
});

// Update order
app.put('/api/orders/:id', (req, res) => {
  if (!orders.has(req.params.id)) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const updated = { ...orders.get(req.params.id), ...req.body };
  orders.set(req.params.id, updated);
  res.json(updated);
});

// Get one / all
app.get('/api/orders/:id', (req, res) => {
  const order = orders.get(req.params.id);
  order ? res.json(order) : res.status(404).json({ error: 'Not found' });
});
app.get('/api/orders', (req, res) => res.json([...orders.values()]));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('ERP running on ' + PORT));