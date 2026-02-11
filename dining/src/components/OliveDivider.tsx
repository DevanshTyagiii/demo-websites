const OliveDivider = ({ className = "" }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-4 py-4 ${className}`}>
    <div className="gold-line flex-1 max-w-[120px]" />
    <svg width="24" height="16" viewBox="0 0 24 16" fill="none" className="text-primary/50">
      <ellipse cx="8" cy="8" rx="5" ry="3" transform="rotate(-15 8 8)" stroke="currentColor" strokeWidth="0.7" />
      <ellipse cx="16" cy="8" rx="5" ry="3" transform="rotate(15 16 8)" stroke="currentColor" strokeWidth="0.7" />
      <path d="M12 1v14" stroke="currentColor" strokeWidth="0.5" />
    </svg>
    <div className="gold-line flex-1 max-w-[120px]" />
  </div>
);

export default OliveDivider;
