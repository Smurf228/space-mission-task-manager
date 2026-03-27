import './MissionStats.css';

export default function MissionStats({ stats }) {
  if (!stats || stats.total === 0) return null;

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (completionRate / 100) * circumference;

  return (
    <div className="mission-stats">
      <div className="mission-stats__ring">
        <svg viewBox="0 0 100 100" className="mission-stats__svg">
          <circle className="mission-stats__track" cx="50" cy="50" r="45" />
          <circle
            className="mission-stats__progress"
            cx="50" cy="50" r="45"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="mission-stats__ring-text">
          <span className="mission-stats__percent">{completionRate}%</span>
          <span className="mission-stats__ring-label">Complete</span>
        </div>
      </div>

      <div className="mission-stats__breakdown">
        <div className="mission-stats__row">
          <span className="mission-stats__dot mission-stats__dot--low" />
          <span>Low Orbit</span>
          <span className="mission-stats__val">{stats.byPriority.LOW}</span>
        </div>
        <div className="mission-stats__row">
          <span className="mission-stats__dot mission-stats__dot--medium" />
          <span>Deep Space</span>
          <span className="mission-stats__val">{stats.byPriority.MEDIUM}</span>
        </div>
        <div className="mission-stats__row">
          <span className="mission-stats__dot mission-stats__dot--critical" />
          <span>Critical</span>
          <span className="mission-stats__val">{stats.byPriority.CRITICAL}</span>
        </div>
      </div>
    </div>
  );
}
