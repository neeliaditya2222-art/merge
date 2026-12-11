const MergeLogo = ({ size = 30, showWordmark = true, compact = false, monochrome = false, wordmarkColor = 'var(--text-main)' }) => {
  const bg = monochrome ? 'currentColor' : '#244B42';
  const leftPath = monochrome ? 'var(--bg-main)' : '#F5F4EF';
  const rightPath = monochrome ? 'var(--bg-main)' : '#A9BBA9';
  const nodeColor = monochrome ? 'var(--bg-main)' : '#C99F62';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? '0.5rem' : '0.65rem', userSelect: 'none' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, display: 'block' }}
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="7" fill={bg} />
        <path d="M8 9.5H13.2L17.6 15.2L13.2 22.5H8L12.6 15.2L8 9.5Z" fill={leftPath} />
        <path d="M16.2 15.2L20.4 9.5H24.5L19.8 16L24.5 22.5H20.4L16.2 15.2Z" fill={rightPath} />
        <circle cx="17.2" cy="16" r="1.75" fill={nodeColor} />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-family)',
            fontWeight: 700,
            fontSize: compact ? '1rem' : '1.125rem',
            letterSpacing: '0.08em',
            color: wordmarkColor,
            lineHeight: 1
          }}
        >
          MERGE
        </span>
      )}
    </span>
  );
};

export default MergeLogo;
