import { MouseEvent, useState } from 'react';

const ZapIcon = () => (
  <svg className="badge-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M9.8 1.2 3.8 9.2c-.3.4 0 .9.5.9h2.8l-.9 4.6c-.1.5.5.8.8.4l6.1-8.8c.3-.4 0-.9-.5-.9H9.6l1-3.8c.1-.5-.5-.8-.8-.4Z"
      fill="currentColor"
    />
  </svg>
);

const CheckIcon = () => (
  <svg className="badge-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M6.6 11.4 3.3 8.1a.6.6 0 0 1 0-.9l.9-.9c.2-.2.6-.2.9 0l1.9 1.9 4.8-4.8c.2-.2.6-.2.9 0l.9.9c.2.2.2.6 0 .9l-6.2 6.2c-.2.2-.6.2-.9 0Z"
      fill="currentColor"
    />
  </svg>
);

const BullseyeIcon = () => (
  <svg className="badge-icon" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm0 10.6a4.1 4.1 0 1 1 0-8.2 4.1 4.1 0 0 1 0 8.2Zm0-5.7a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"
      fill="currentColor"
    />
  </svg>
);

const heroBadges = [
  { text: 'PlutoxAI APQR 80% faster', Icon: ZapIcon },
  { text: 'Audit-ready in one click', Icon: CheckIcon },
  { text: '$81B market quest', Icon: BullseyeIcon }
];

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
        {heroBadges.map(({ text, Icon }) => (
          <div key={text} className="badge">
            <Icon />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroGandalf;
