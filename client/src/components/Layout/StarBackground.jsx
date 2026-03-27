import { useMemo } from 'react';
import './StarBackground.css';

export default function StarBackground() {
  const stars = useMemo(() => {
    const layers = [
      { count: 80, className: 'star--small' },
      { count: 40, className: 'star--medium' },
      { count: 15, className: 'star--large' },
    ];
    const allStars = [];
    layers.forEach((layer) => {
      for (let i = 0; i < layer.count; i++) {
        allStars.push({
          id: `${layer.className}-${i}`,
          className: layer.className,
          style: {
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          },
        });
      }
    });
    return allStars;
  }, []);

  return (
    <div className="star-background" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className={`star ${star.className}`}
          style={star.style}
        />
      ))}
    </div>
  );
}
