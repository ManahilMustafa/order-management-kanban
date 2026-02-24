'use client';

import { useState, useEffect } from 'react';
import Section from './Section';

export default function KanbanBoard() {
  const [ordersById, setOrdersById] = useState({});
  const [statusById, setStatusById] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch orders from API
  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      if (response.ok) {
        const data = await response.json();
        const newOrdersById = { ...ordersById };
        const newStatusById = { ...statusById };

        // Add new orders, ignore existing ones
        data.forEach((order) => {
          if (!newOrdersById[order.id]) {
            newOrdersById[order.id] = order;
            newStatusById[order.id] = order.status;
          }
        });

        setOrdersById(newOrdersById);
        setStatusById(newStatusById);
        setLoading(false);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setLoading(false);
    }
  };

  // Initial fetch and polling setup
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Poll every 10 seconds
    return () => clearInterval(interval);
  }, []);

  // Handle status change
  const handleStatusChange = async (orderId, newStatus) => {
    // Update UI immediately
    setStatusById((prev) => ({
      ...prev,
      [orderId]: newStatus,
    }));

    // Send update to API
    try {
      const response = await fetch('/api/orders/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_id: orderId,
          new_status: newStatus,
        }),
      });

      if (!response.ok) {
        // Revert on error
        const currentOrder = ordersById[orderId];
        setStatusById((prev) => ({
          ...prev,
          [orderId]: currentOrder.status,
        }));
        console.error('Failed to update order status');
      } else {
        // Update the order object with new status
        setOrdersById((prev) => ({
          ...prev,
          [orderId]: {
            ...prev[orderId],
            status: newStatus,
          },
        }));
      }
    } catch (error) {
      // Revert on error
      const currentOrder = ordersById[orderId];
      setStatusById((prev) => ({
        ...prev,
        [orderId]: currentOrder.status,
      }));
      console.error('Error updating order status:', error);
    }
  };

  // Prepare orders array with current status
  const orders = Object.keys(ordersById).map((id) => ({
    ...ordersById[id],
    status: statusById[id],
  }));

  const expressOrders = orders.filter((order) => order.type === 'express');
  const normalOrders = orders.filter((order) => order.type === 'normal');

  if (loading && orders.length === 0) {
    return <div className="kanban-container"><p>Loading orders...</p></div>;
  }

  return (
    <div className="kanban-container">
      <div className="kanban-header">
        <h1>Order Management Kanban</h1>
      </div>

      <Section
        title="Express Orders"
        statuses={['new', 'preparing', 'ready', 'delivering']}
        orders={expressOrders}
        orderType="express"
        onStatusChange={handleStatusChange}
        className="express-section"
      />

      <Section
        title="Normal Orders"
        statuses={['new', 'preparing', 'ready', 'delivering', 'delivered', 'cancelled']}
        orders={normalOrders}
        orderType="normal"
        onStatusChange={handleStatusChange}
        className="normal-section"
      />
    </div>
  );
}
