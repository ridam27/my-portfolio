// Consistent inline SVG icon set (uniform stroke weight & crisp across all OSes/devices)

const baseProps = {
  viewBox: '0 0 16 16',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export function ArrowUpRightIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

export function ArrowDownIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M8 3.25V12.25" />
      <path d="M4 8.5L8 12.5L12 8.5" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M3.25 8H12.25" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}
