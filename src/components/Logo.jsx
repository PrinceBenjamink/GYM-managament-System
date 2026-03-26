import { useTheme } from '../context/ThemeContext.jsx';

const Logo = ({ size = 40 }) => {
  const { colors } = useTheme();
  
  const logoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textDecoration: 'none',
    transition: 'transform 0.3s ease',
    cursor: 'pointer'
  };

  return (
    <div style={logoStyle}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transition: 'transform 0.3s ease',
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
        }}
      >
        {/* Barbell/Dumbbell Design */}
        {/* Left weight plate */}
        <rect
          x="10"
          y="50"
          width="20"
          height="20"
          rx="4"
          fill={colors.secondary}
          opacity="0.9"
        />
        <rect
          x="12"
          y="52"
          width="16"
          height="16"
          rx="2"
          fill="none"
          stroke={colors.surface}
          strokeWidth="1.5"
        />
        
        {/* Center bar */}
        <rect
          x="30"
          y="55"
          width="60"
          height="10"
          rx="5"
          fill={colors.secondary}
        />
        <rect
          x="32"
          y="57"
          width="56"
          height="6"
          rx="3"
          fill={colors.surface}
          opacity="0.3"
        />
        
        {/* Right weight plate */}
        <rect
          x="90"
          y="50"
          width="20"
          height="20"
          rx="4"
          fill={colors.secondary}
          opacity="0.9"
        />
        <rect
          x="92"
          y="52"
          width="16"
          height="16"
          rx="2"
          fill="none"
          stroke={colors.surface}
          strokeWidth="1.5"
        />
        
        {/* Decorative lines for strength */}
        <line
          x1="20"
          y1="35"
          x2="20"
          y2="45"
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="100"
          y1="35"
          x2="100"
          y2="45"
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="20"
          y1="75"
          x2="20"
          y2="85"
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        <line
          x1="100"
          y1="75"
          x2="100"
          y2="85"
          stroke={colors.secondary}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.7"
        />
        
        {/* Animated pulse effect */}
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={colors.secondary}
          strokeWidth="2"
          opacity="0.2"
        >
          <animate
            attributeName="r"
            values="45;50;45"
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.2;0.1;0.2"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      </svg>
      
      {/* GYM Text */}
      <span
        style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: colors.secondary,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >
        Iron Hive
      </span>
    </div>
  );
};

export default Logo;
