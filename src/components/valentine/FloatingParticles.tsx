import { useMemo } from "react";

const FloatingParticles = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        width: 100 + i * 35,
        height: 100 + i * 30,
        left: (i * 11 + 3) % 95,
        top: (i * 14 + 5) % 90,
        delay: i * 0.9,
        duration: 5 + i * 0.7,
        hue: 120 + (i * 8) % 50,
        opacity: 0.06 + (i % 4) * 0.02,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-float-slow"
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            background: `hsl(${p.hue} 45% 65% / ${p.opacity})`,
            filter: "blur(40px)",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingParticles;
