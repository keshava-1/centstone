const PARTICLES = [
  { top: '12%', left: '2%', size: 7, color: 'red', duration: '10s', delay: '0s' },
  { top: '46%', left: '1.5%', size: 6, color: 'contrast', duration: '13s', delay: '-5s' },
  { top: '12%', right: '5%', size: 8, color: 'red', duration: '11s', delay: '-1.5s' },
  { top: '28%', right: '3%', size: 7, color: 'contrast', duration: '12s', delay: '-3s' },
  { top: '52%', right: '4%', size: 8, color: 'red', duration: '10s', delay: '-4s' },
  { top: '76%', right: '8%', size: 7, color: 'contrast', duration: '13s', delay: '-7s' },
  { top: '14%', right: '38%', size: 6, color: 'red', duration: '12s', delay: '-4.5s' },
  { top: '86%', right: '32%', size: 6, color: 'red', duration: '11s', delay: '-3.5s' },
];

const DOT_WAVE_POINTS = [
  { x: 16, y: 42, r: 2.8 },
  { x: 36, y: 34, r: 3.1 },
  { x: 56, y: 28, r: 3.4 },
  { x: 76, y: 28, r: 3.1 },
  { x: 96, y: 34, r: 2.8 },
  { x: 116, y: 44, r: 2.6 },
  { x: 136, y: 52, r: 2.6 },
  { x: 156, y: 52, r: 2.8 },
  { x: 176, y: 44, r: 3.1 },
  { x: 196, y: 34, r: 3.4 },
  { x: 216, y: 26, r: 3.1 },
  { x: 236, y: 24, r: 2.8 },
  { x: 26, y: 66, r: 2.6 },
  { x: 46, y: 58, r: 2.8 },
  { x: 66, y: 52, r: 3.1 },
  { x: 86, y: 52, r: 2.8 },
  { x: 106, y: 58, r: 2.6 },
  { x: 126, y: 68, r: 2.6 },
  { x: 146, y: 74, r: 2.6 },
  { x: 166, y: 72, r: 2.8 },
  { x: 186, y: 64, r: 3.1 },
  { x: 206, y: 54, r: 2.8 },
  { x: 226, y: 48, r: 2.6 },
];

export default function AmbientBackground({
  variant = 'light',
  showGlow = true,
  showBubbles = true,
  showDotWave = true,
  showParticles = true,
}) {
  const isNavy = variant === 'navy';

  const getParticleClass = (color) => {
    if (color === 'red') {
      return isNavy ? 'bg-[#F2101C]/85' : 'bg-[#F2101C]/65';
    }
    if (color === 'contrast') {
      return isNavy ? 'bg-white/65' : 'bg-[#141414]/40';
    }
    return isNavy ? 'bg-white/30' : 'bg-[#141414]/25';
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none z-0"
    >
      {/* Gradient Glow */}
      {showGlow && (
        <>
          <div
            className="absolute -top-24 -right-16 w-[520px] h-[520px] rounded-full"
            style={{
              background: isNavy
                ? 'radial-gradient(circle, rgba(242, 16, 28, 0.24) 0%, rgba(242, 16, 28, 0) 70%)'
                : 'radial-gradient(circle, rgba(242, 16, 28, 0.11) 0%, rgba(242, 16, 28, 0) 70%)',
            }}
          />
          {isNavy && (
            <div
              className="absolute -bottom-28 right-0 w-[500px] h-[500px] rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0) 72%)',
              }}
            />
          )}
        </>
      )}

      {/* Floating Softly Blurred Bubbles */}
      {showBubbles && (
        <>
          <div
            className={`animate-bubble-a absolute -top-12 right-[10%] w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-2xl ${
              isNavy ? 'bg-[#F2101C]/20' : 'bg-[#F2101C]/[0.09]'
            }`}
          />
          {isNavy && (
            <div className="animate-bubble-b absolute -bottom-16 left-[6%] w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-2xl bg-white/10" />
          )}
        </>
      )}

      {/* Animated Dot Wave (inspired by the Centstone dotted logo mark) */}
      {showDotWave && (
        <svg
          viewBox="0 0 260 96"
          className={`animate-dot-wave absolute bottom-3 right-3 sm:right-8 w-64 sm:w-88 h-auto ${
            isNavy ? 'opacity-55' : 'opacity-60'
          }`}
          fill="none"
        >
          {DOT_WAVE_POINTS.map((pt, index) => (
            <circle
              key={index}
              cx={pt.x}
              cy={pt.y}
              r={pt.r}
              fill={
                index % 3 === 0
                  ? '#F2101C'
                  : isNavy
                  ? '#FFFFFF'
                  : '#141414'
              }
            />
          ))}
        </svg>
      )}

      {/* Slow Floating Brand Particles */}
      {showParticles &&
        PARTICLES.map((particle, index) => (
          <span
            key={index}
            className={`animate-particle absolute rounded-full ${getParticleClass(particle.color)}`}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
    </div>
  );
}
