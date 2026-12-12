function StatsCard({ title, count, icon: Icon, color }) {
  return (
    <div className="stats-card">
      <div className={`stat-icon ${color}`}>
        <Icon size={23} />
      </div>

      <p>{title}</p>
      <h2>{count}</h2>
    </div>
  );
}

export default StatsCard;