import Column from './Column';

export default function Section({ title, statuses, orders, orderType, onStatusChange, className }) {
  return (
    <section className={`section ${className}`}>
      <h2 className="section-title">{title}</h2>
      <div className="columns-wrapper">
        {statuses.map((status) => (
          <Column
            key={status}
            status={status}
            orders={orders}
            orderType={orderType}
            onStatusChange={onStatusChange}
          />
        ))}
      </div>
    </section>
  );
}
