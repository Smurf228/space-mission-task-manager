import { GiPlanetCore, GiRingedPlanet, GiJupiter, GiOrbit, GiGalaxy, GiStarShuriken } from 'react-icons/gi';
import './PlanetBadge.css';

const PLANET_ICONS = {
  mars: GiPlanetCore,
  saturn: GiRingedPlanet,
  jupiter: GiJupiter,
  neptune: GiOrbit,
  galaxy: GiGalaxy,
  nebula: GiStarShuriken,
};

export default function PlanetBadge({ planet, size = 'sm' }) {
  if (!planet) return null;
  const Icon = PLANET_ICONS[planet.icon] || GiPlanetCore;

  return (
    <span
      className={`planet-badge planet-badge--${size}`}
      style={{
        '--planet-color': planet.color,
        borderColor: `${planet.color}40`,
        background: `${planet.color}15`,
      }}
    >
      <Icon style={{ color: planet.color }} />
      <span>{planet.name}</span>
    </span>
  );
}

export { PLANET_ICONS };
