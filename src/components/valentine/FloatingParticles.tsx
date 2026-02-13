import { useMemo } from "react";

const FloatingParticles = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        width: 120 + i * 30,
        height: 120 + i * 25,
        left: (i * 13 + 5) % 95,
        top: (i * 17 + 8) % 90,
        delay: i * 1.2,
        duration: 6 + i * 0.8,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="blob animate-float-slow"
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
