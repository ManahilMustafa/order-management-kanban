// This is a mock implementation - in production, use a real database
// For testing purposes, we'll store state in memory during the session

let orderStates = {};

export default function handler(req, res) {
  if (req.method === 'POST') {
    const { order_id, new_status } = req.body;

    if (!order_id || !new_status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Store the status update
    orderStates[order_id] = new_status;

    res.status(200).json({
      success: true,
      order_id,
      new_status,
      message: 'Order status updated successfully',
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
