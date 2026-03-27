import { motion } from 'framer-motion';
import { IoCheckmarkCircle, IoEllipseOutline, IoTrash, IoPencil, IoTime, IoRocket } from 'react-icons/io5';
import PlanetBadge from '../Planets/PlanetBadge';
import './MissionCard.css';

const PRIORITY_LABELS = {
  LOW: 'Low Orbit',
  MEDIUM: 'Deep Space',
  CRITICAL: 'Critical',
};

const STATUS_LABELS = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
};

const STATUS_CYCLE = {
  PENDING: 'IN_PROGRESS',
  IN_PROGRESS: 'COMPLETED',
  COMPLETED: 'PENDING',
};

export default function MissionCard({ mission, onStatusChange, onEdit, onDelete }) {
  const isCompleted = mission.status === 'COMPLETED';
  const isCritical = mission.priority === 'CRITICAL';

  const formatDeadline = (date) => {
    if (!date) return null;
    const d = new Date(date);
    const now = new Date();
    const diff = d - now;
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (days < 0) return { text: `${formatted} (overdue)`, className: 'overdue' };
    if (days <= 2) return { text: `${formatted} (${days}d left)`, className: 'urgent' };
    return { text: formatted, className: '' };
  };

  const deadlineInfo = formatDeadline(mission.deadline);

  return (
    <motion.div
      className={`mission-card ${isCompleted ? 'mission-card--completed' : ''} ${isCritical && !isCompleted ? 'mission-card--critical' : ''}`}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`mission-card__priority-bar mission-card__priority-bar--${mission.priority.toLowerCase()}`} />

      <div className="mission-card__content">
        <div className="mission-card__top">
          <button
            className={`mission-card__status-btn mission-card__status-btn--${mission.status.toLowerCase()}`}
            onClick={() => onStatusChange(mission.id, STATUS_CYCLE[mission.status])}
            title={`Status: ${STATUS_LABELS[mission.status]}. Click to change.`}
          >
            {isCompleted ? <IoCheckmarkCircle /> : mission.status === 'IN_PROGRESS' ? <IoRocket /> : <IoEllipseOutline />}
          </button>

          <div className="mission-card__info">
            <h3 className={`mission-card__title ${isCompleted ? 'mission-card__title--done' : ''}`}>
              {mission.title}
            </h3>
            {mission.description && (
              <p className="mission-card__desc">{mission.description}</p>
            )}
          </div>

          <div className="mission-card__actions">
            <button className="mission-card__action" onClick={() => onEdit(mission)} title="Edit">
              <IoPencil />
            </button>
            <button className="mission-card__action mission-card__action--delete" onClick={() => onDelete(mission.id)} title="Delete">
              <IoTrash />
            </button>
          </div>
        </div>

        <div className="mission-card__meta">
          <span className={`mission-card__priority mission-card__priority--${mission.priority.toLowerCase()}`}>
            {PRIORITY_LABELS[mission.priority]}
          </span>

          {mission.planet && <PlanetBadge planet={mission.planet} />}

          {deadlineInfo && (
            <span className={`mission-card__deadline ${deadlineInfo.className}`}>
              <IoTime /> {deadlineInfo.text}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
