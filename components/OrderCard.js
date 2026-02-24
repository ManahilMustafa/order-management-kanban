export default function OrderCard({ order, orderType, onStatusChange, nextStatus }) {
  const isExpress = orderType === 'express';
  const statusTransitions = {
    express: {
      new: 'preparing',
      preparing: 'ready',
      ready: 'delivering',
      delivering: null,
    },
    normal: {
      new: 'preparing',
      preparing: 'ready',
      ready: 'delivering',
      delivering: 'delivered',
      delivered: null,
      cancelled: null,
    },
  };

  const getNextStatus = (currentStatus) => {
    const transitions = statusTransitions[isExpress ? 'express' : 'normal'];
    return transitions[currentStatus] || null;
  };

  const handleMove = async () => {
    const next = getNextStatus(order.status);
    if (next) {
      onStatusChange(order.id, next);
    }
  };

  const next = getNextStatus(order.status);
  const canMove = next !== null;

  return (
    <div className="order-card">
      <div className="order-card-header">
        <span className="order-id">#{order.id}</span>
        <span className={`order-type-badge ${isExpress ? 'express' : 'normal'}`}>
          {isExpress ? 'Express' : 'Normal'}
        </span>
      </div>
      <div className="order-customer">{order.customer}</div>
      <div className="order-info">
        <span>{order.items} items</span>
        <span className="order-total">${order.total.toFixed(2)}</span>
      </div>
      <div className="card-actions">
        {canMove && (
          <button className="action-btn primary" onClick={handleMove}>
            Move to {next}
          </button>
        )}
        {!canMove && <button className="action-btn" disabled>No actions</button>}
      </div>
    </div>
  );
}
