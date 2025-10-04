import { MouseEvent, useState } from 'react';

const HeroGandalf = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const { currentTarget, clientX, clientY } = event;
    const rect = currentTarget.getBoundingClientRect();
    const relativeX = (clientX - rect.left) / rect.width;
    const relativeY = (clientY - rect.top) / rect.height;
    setTilt({
      x: (relativeY - 0.5) * 10,
      y: (relativeX - 0.5) * 10
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="hero-shell" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div
        className="hero-card"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${-tilt.y}deg)`
        }}
      >
        <div className="ambient-glow" />
        <svg
          className="wizard"
          viewBox="0 0 320 360"
          role="img"
          aria-labelledby="wizardTitle"
        >
          <title id="wizardTitle">PlutoxAI's Gandalf, the compliance guide</title>
          <defs>
            <radialGradient id="orb" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="#96f7ff" stopOpacity="1" />
              <stop offset="100%" stopColor="#0ff3ff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="robe" x1="0" x2="1">
              <stop offset="0%" stopColor="#4b5cff" />
              <stop offset="100%" stopColor="#8f5bff" />
            </linearGradient>
          </defs>
          <circle cx="240" cy="90" r="55" fill="url(#orb)" className="orb" />
          <path
            d="M40 300 C70 200 130 110 210 110 C260 110 290 210 310 300"
            fill="#ececff"
            opacity="0.9"
          />
          <path
            d="M120 60 C130 10 210 10 230 70 C190 85 150 90 120 60"
            fill="#1a1f3f"
          />
          <path
            d="M100 160 Q160 110 220 160 L240 290 L80 290 Z"
            fill="url(#robe)"
          />
          <path
            d="M140 170 Q160 180 180 170"
            stroke="#fafaff"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="150" cy="150" r="6" fill="#0c1020" />
          <circle cx="190" cy="150" r="6" fill="#0c1020" />
          <path
            d="M160 205 Q170 215 180 205"
            stroke="#0c1020"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="240" y="80" width="16" height="170" rx="8" fill="#cfd6ff" />
          <circle cx="248" cy="70" r="16" fill="#eaf4ff" stroke="#87f8ff" strokeWidth="4" />
        </svg>
        <div className="hero-copy">
          <h1>PlutoxAI Investor Agent</h1>
          <p>
            Meet Gandalf, the witty compliance bard guiding investors through PlutoxAI's platform -
            market, product, founders, and traction on tap.
          </p>
          <div className="hero-tags">
            <span>PlutoxAI Platform</span>
            <span>APQR automation</span>
            <span>Investor-grade humor</span>
          </div>
        </div>
      </div>
      <div className="floating-badges">
        <div className="badge">PlutoxAI APQR 80% faster [zap]</div>
        <div className="badge">Audit-ready in one click [check]</div>
        <div className="badge">$81B market quest [bullseye]</div>
      </div>
    </div>
  );
};

export default HeroGandalf;
