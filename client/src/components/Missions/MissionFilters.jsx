import './MissionFilters.css';

export default function MissionFilters({ filters, planets, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="mission-filters">
      <div className="mission-filters__group">
        <label className="mission-filters__label">Status</label>
        <select
          value={filters.status || ''}
          onChange={(e) => handleChange('status', e.target.value || null)}
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
      </div>

      <div className="mission-filters__group">
        <label className="mission-filters__label">Threat Level</label>
        <select
          value={filters.priority || ''}
          onChange={(e) => handleChange('priority', e.target.value || null)}
        >
          <option value="">All Levels</option>
          <option value="LOW">Low Orbit</option>
          <option value="MEDIUM">Deep Space</option>
          <option value="CRITICAL">Critical</option>
        </select>
      </div>

      <div className="mission-filters__group">
        <label className="mission-filters__label">Planet</label>
        <select
          value={filters.planetId || ''}
          onChange={(e) => handleChange('planetId', e.target.value ? parseInt(e.target.value) : null)}
        >
          <option value="">All Planets</option>
          {planets.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="mission-filters__group">
        <label className="mission-filters__label">Sort By</label>
        <select
          value={filters.sort || 'newest'}
          onChange={(e) => handleChange('sort', e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="priority">Priority</option>
          <option value="deadline">Deadline</option>
        </select>
      </div>
    </div>
  );
}
