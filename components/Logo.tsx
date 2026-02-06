export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className} 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer Hexagon */}
      <path 
        d="M50 5 L93.3 30 V80 L50 105 L6.7 80 V30 L50 5 Z" 
        stroke="currentColor" 
        strokeWidth="2"
        className="opacity-50"
      />
      {/* Inner M like shape */}
      <path 
        d="M30 40 V70 M30 40 L50 60 L70 40 M70 40 V70" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Dot for AI */}
      <circle cx="50" cy="25" r="4" fill="currentColor" className="text-emerald-500" />
    </svg>
  );
};
