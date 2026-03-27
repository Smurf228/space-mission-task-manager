import { useState, useEffect } from 'react';
import PlanetSelector from '../Planets/PlanetSelector';
import Button from '../UI/Button';
import './MissionForm.css';

const INITIAL_STATE = {
  title: '',
  description: '',
  priority: 'LOW',
  deadline: '',
  planetId: null,
};

export default function MissionForm({ planets, onSubmit, onCancel, editMission }) {
  const [form, setForm] = useState(INITIAL_STATE);

  useEffect(() => {
    if (editMission) {
      setForm({
        title: editMission.title || '',
        description: editMission.description || '',
        priority: editMission.priority || 'LOW',
        deadline: editMission.deadline ? editMission.deadline.slice(0, 16) : '',
        planetId: editMission.planetId || null,
      });
    } else {
      setForm(INITIAL_STATE);
    }
  }, [editMission]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim() || null,
      priority: form.priority,
      deadline: form.deadline || null,
      planetId: form.planetId,
    });
    setForm(INITIAL_STATE);
  };

  return (
    <form className="mission-form" onSubmit={handleSubmit}>
      <div className="mission-form__field">
        <label className="mission-form__label">Mission Name *</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter mission objective..."
          maxLength={200}
          required
          autoFocus
        />
      </div>

      <div className="mission-form__field">
        <label className="mission-form__label">Briefing</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Mission details (optional)..."
          rows={3}
          maxLength={2000}
        />
      </div>

      <div className="mission-form__row">
        <div className="mission-form__field">
          <label className="mission-form__label">Threat Level</label>
          <select name="priority" value={form.priority} onChange={handleChange}>
            <option value="LOW">Low Orbit</option>
            <option value="MEDIUM">Deep Space</option>
            <option value="CRITICAL">Critical</option>
          </select>
        </div>

        <div className="mission-form__field">
          <label className="mission-form__label">Launch Window</label>
          <input
            type="datetime-local"
            name="deadline"
            value={form.deadline}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mission-form__field">
        <label className="mission-form__label">Assign Planet</label>
        <PlanetSelector
          planets={planets}
          value={form.planetId}
          onChange={(planetId) => setForm((prev) => ({ ...prev, planetId }))}
        />
      </div>

      <div className="mission-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Abort
        </Button>
        <Button type="submit" variant="primary">
          {editMission ? 'Update Mission' : 'Launch Mission'}
        </Button>
      </div>
    </form>
  );
}
