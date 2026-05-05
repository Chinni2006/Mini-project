function AnalyticsCard({ title, value, color }) {
  return (
    <div className={`analytics-card ${color}`}>
      <h3>{title}</h3>
      <div className="value">{value}</div>
    </div>
  );
}

export default AnalyticsCard;
