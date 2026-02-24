// Mock database - in production, use a real database
let orders = [
  {
    id: 'ORD-001',
    customer: 'John Smith',
    items: 3,
    total: 129.99,
    type: 'express',
    status: 'new',
  },
  {
    id: 'ORD-002',
    customer: 'Jane Doe',
    items: 2,
    total: 89.50,
    type: 'normal',
    status: 'new',
  },
  {
    id: 'ORD-003',
    customer: 'Bob Johnson',
    items: 5,
    total: 249.99,
    type: 'express',
    status: 'preparing',
  },
  {
    id: 'ORD-004',
    customer: 'Alice Wilson',
    items: 1,
    total: 45.00,
    type: 'normal',
    status: 'new',
  },
  {
    id: 'ORD-005',
    customer: 'Charlie Brown',
    items: 4,
    total: 199.99,
    type: 'normal',
    status: 'ready',
  },
  {
    id: 'ORD-006',
    customer: 'Diana Prince',
    items: 2,
    total: 99.99,
    type: 'express',
    status: 'ready',
  },
];

export default function handler(req, res) {
  if (req.method === 'GET') {
    // Return all orders
    res.status(200).json(orders);
  } else if (req.method === 'POST') {
    // Add new order
    const { customer, items, total, type, status } = req.body;

    if (!customer || !items || total === undefined || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newOrder = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      customer,
      items,
      total,
      type,
      status: status || 'new',
    };

    orders.push(newOrder);
    res.status(201).json(newOrder);
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
