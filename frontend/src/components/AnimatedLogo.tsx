import { useState, useEffect, useCallback } from 'react';

interface AnimatedLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AnimatedLogo({ variant = 'dark', size = 'md', className = '' }: AnimatedLogoProps) {
  const [stage, setStage] = useState<'horizontal' | 'rotating' | 'done'>('horizontal');
  const [showText, setShowText] = useState(false);

  const runAnimation = useCallback(() => {
    // Reset
    setStage('horizontal');
    setShowText(false);

    const t1 = setTimeout(() => setStage('rotating'), 500);
    const t2 = setTimeout(() => setStage('done'), 1200);
    const t3 = setTimeout(() => setShowText(true), 1300);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  // Play on mount
  useEffect(() => {
    const cleanup = runAnimation();
    return cleanup;
  }, [runAnimation]);

  // Replay on hover
  const handleMouseEnter = () => {
    runAnimation();
  };

  const sizes = {
    sm: { height: 56, textSize: 'text-2xl' },
    md: { height: 68, textSize: 'text-3xl' },
    lg: { height: 88, textSize: 'text-5xl' },
  };

  const { height, textSize } = sizes[size];

  const mainColor = variant === 'dark' ? '#5c2434' : '#ffffff';
  const bgColor = variant === 'dark' ? '#ffffff' : '#5c2434';
  const textColor = variant === 'dark' ? 'text-gray-900' : 'text-white';
  const itColor = variant === 'dark' ? 'text-gray-500' : 'text-white/70';

  const rotation = stage === 'horizontal' ? 0 : 90;

  return (
    <div
      className={`flex items-center cursor-pointer ${className}`}
      style={{ overflow: 'visible', paddingBottom: '4px' }}
      onMouseEnter={handleMouseEnter}
    >
      {/* Animated lock */}
      <svg
        width={height}
        height={height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transform: `rotate(${rotation}deg) translateY(4px)`,
          transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)',
          flexShrink: 0,
        }}
      >
        <g transform="translate(24, 24)">
          {/* Shackle */}
          <path
            d="M-7 -2V-7C-7 -13 -4 -17 0 -17C4 -17 7 -13 7 -7V-2"
            stroke={mainColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Body */}
          <rect x="-11" y="-2" width="22" height="18" rx="6" fill={mainColor} />
          {/* Keyhole */}
          <circle cx="0" cy="5.5" r="2.8" fill={bgColor} />
          <rect x="-1.2" y="7" width="2.4" height="5" rx="1.2" fill={bgColor} />
        </g>
      </svg>

      {/* Text emerges FROM the lock */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginLeft: '-12px',
          marginTop: '-6px',
          overflow: 'visible',
          clipPath: showText ? 'inset(-10px -10px -10px 0)' : 'inset(-10px 100% -10px 0)',
          transform: showText ? 'translateX(0)' : 'translateX(-20px)',
          opacity: showText ? 1 : 0,
          transition: 'clip-path 0.6s cubic-bezier(0.25, 1, 0.5, 1), transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.3s ease',
        }}
      >
        <span className={`${textSize} tracking-tight whitespace-nowrap leading-normal font-[Caveat]`}>
          <span className={`font-semibold ${textColor}`}>eleg</span>
          <span className={`font-extrabold ${itColor}`}>IT</span>
        </span>
      </div>
    </div>
  );
}
