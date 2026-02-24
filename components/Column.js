import OrderCard from './OrderCard';

export default function Column({ status, orders, orderType, onStatusChange }) {
  const statusLabels = {
    new: 'New Orders',
    preparing: 'Preparing',
    ready: 'Ready',
    delivering: 'Delivering',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };

  const statusCount = orders.filter((order) => order.status === status).length;

  return (
    <div className="column">
      <div className="column-header">
        <span className="column-status-badge">{statusLabels[status]}</span>
        <span style={{ marginLeft: '8px', color: '#999', fontSize: '12px' }}>
          ({statusCount})
        </span>
      </div>
      <div className="cards-container">
        {orders.filter((order) => order.status === status).length > 0 ? (
          orders
            .filter((order) => order.status === status)
            .map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                orderType={orderType}
                onStatusChange={onStatusChange}
              />
            ))
        ) : (
          <div className="empty-state">No orders</div>
        )}
      </div>
    </div>
  );
}
