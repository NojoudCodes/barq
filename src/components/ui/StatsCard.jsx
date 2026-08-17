export default function StatsCard({ icon: Icon, title, value, desc, color }) {
  return (
    <div className="stats shadow">
      <div className="stat">
        <div className={`stat-figure ${color}`}>
          <Icon className="inline-block h-8 w-8 stroke-current" />
        </div>
        <div className="stat-title text-paragraph">{title}</div>
        <div className="stat-value">{value}</div>
        <div className="stat-desc text-paragraph">{desc}</div>

      </div>
    </div>
  );
}