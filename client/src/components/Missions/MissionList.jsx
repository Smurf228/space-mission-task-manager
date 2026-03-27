import { AnimatePresence } from 'framer-motion';
import MissionCard from './MissionCard';
import './MissionList.css';

export default function MissionList({ missions, onStatusChange, onEdit, onDelete }) {
  if (missions.length === 0) {
    return (
      <div className="mission-list__empty">
        <span className="mission-list__empty-icon">🛸</span>
        <p>No missions found</p>
        <span className="mission-list__empty-sub">Launch your first mission!</span>
      </div>
    );
  }

  return (
    <div className="mission-list">
      <AnimatePresence mode="popLayout">
        {missions.map((mission) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            onStatusChange={onStatusChange}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
