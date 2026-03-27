import './Header.css';
import { GiRocketFlight } from 'react-icons/gi';

export default function Header({ stats }) {
  return (
    <header className="header">
      <div className="header__brand">
        <GiRocketFlight className="header__icon" />
        <h1 className="header__title">Mission Control</h1>
      </div>
      {stats && (
        <div className="header__stats">
          <div className="header__stat">
            <span className="header__stat-value">{stats.total}</span>
            <span className="header__stat-label">Missions</span>
          </div>
          <div className="header__stat header__stat--active">
            <span className="header__stat-value">{stats.inProgress}</span>
            <span className="header__stat-label">Active</span>
          </div>
          <div className="header__stat header__stat--done">
            <span className="header__stat-value">{stats.completed}</span>
            <span className="header__stat-label">Completed</span>
          </div>
        </div>
      )}
    </header>
  );
}
