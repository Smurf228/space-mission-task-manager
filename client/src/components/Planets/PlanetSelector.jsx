import { PLANET_ICONS } from './PlanetBadge';
import './PlanetSelector.css';

export default function PlanetSelector({ planets, value, onChange }) {
  return (
    <div className="planet-selector">
      <button
        type="button"
        className={`planet-selector__item ${!value ? 'planet-selector__item--active' : ''}`}
        onClick={() => onChange(null)}
      >
        None
      </button>
      {planets.map((planet) => {
        const Icon = PLANET_ICONS[planet.icon] || PLANET_ICONS.mars;
        return (
          <button
            key={planet.id}
            type="button"
            className={`planet-selector__item ${value === planet.id ? 'planet-selector__item--active' : ''}`}
            style={{
              '--planet-color': planet.color,
              borderColor: value === planet.id ? planet.color : 'transparent',
            }}
            onClick={() => onChange(planet.id)}
          >
            <Icon style={{ color: planet.color }} />
            <span>{planet.name}</span>
          </button>
        );
      })}
    </div>
  );
}
