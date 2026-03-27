import { useState } from 'react';
import { PLANET_ICONS } from './PlanetBadge';
import Button from '../UI/Button';
import { IoAdd, IoTrash, IoPencil } from 'react-icons/io5';
import './PlanetManager.css';

const ICON_OPTIONS = Object.keys(PLANET_ICONS);
const COLOR_PRESETS = ['#ff4d4d', '#f0c040', '#4d94ff', '#ff9f43', '#a855f7', '#00d4ff', '#00e676', '#ff2e63'];

export default function PlanetManager({ planets, onCreate, onUpdate, onDelete }) {
  const [isAdding, setIsAdding] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', color: '#7b2ff7', icon: 'mars' });

  const resetForm = () => {
    setForm({ name: '', color: '#7b2ff7', icon: 'mars' });
    setIsAdding(false);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editId) {
      await onUpdate(editId, form);
    } else {
      await onCreate(form);
    }
    resetForm();
  };

  const startEdit = (planet) => {
    setEditId(planet.id);
    setForm({ name: planet.name, color: planet.color, icon: planet.icon });
    setIsAdding(true);
  };

  const handleDelete = async (planet) => {
    if (planet._count?.missions > 0) {
      alert(`Cannot delete "${planet.name}" — it has ${planet._count.missions} mission(s) assigned.`);
      return;
    }
    await onDelete(planet.id);
  };

  return (
    <div className="planet-manager">
      <div className="planet-manager__header">
        <h3 className="planet-manager__title">🪐 Manage Planets</h3>
        {!isAdding && (
          <Button variant="secondary" size="sm" onClick={() => setIsAdding(true)}>
            <IoAdd /> Add Planet
          </Button>
        )}
      </div>

      {isAdding && (
        <form className="planet-manager__form" onSubmit={handleSubmit}>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Planet name..."
            maxLength={50}
            required
            autoFocus
          />
          <div className="planet-manager__colors">
            {COLOR_PRESETS.map((c) => (
              <button
                key={c}
                type="button"
                className={`planet-manager__color ${form.color === c ? 'active' : ''}`}
                style={{ background: c }}
                onClick={() => setForm({ ...form, color: c })}
              />
            ))}
          </div>
          <div className="planet-manager__icons">
            {ICON_OPTIONS.map((iconName) => {
              const Icon = PLANET_ICONS[iconName];
              return (
                <button
                  key={iconName}
                  type="button"
                  className={`planet-manager__icon-btn ${form.icon === iconName ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, icon: iconName })}
                >
                  <Icon />
                </button>
              );
            })}
          </div>
          <div className="planet-manager__form-actions">
            <Button type="button" variant="ghost" size="sm" onClick={resetForm}>Cancel</Button>
            <Button type="submit" variant="primary" size="sm">{editId ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      )}

      <div className="planet-manager__list">
        {planets.map((planet) => {
          const Icon = PLANET_ICONS[planet.icon] || PLANET_ICONS.mars;
          return (
            <div key={planet.id} className="planet-manager__item">
              <Icon style={{ color: planet.color, fontSize: '1.2rem' }} />
              <span className="planet-manager__name">{planet.name}</span>
              <span className="planet-manager__count">{planet._count?.missions || 0} missions</span>
              <button className="planet-manager__action" onClick={() => startEdit(planet)}>
                <IoPencil />
              </button>
              <button className="planet-manager__action planet-manager__action--delete" onClick={() => handleDelete(planet)}>
                <IoTrash />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
