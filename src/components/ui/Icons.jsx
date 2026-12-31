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

export function ArrowUpIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M8 12.75V3.75" />
      <path d="M4 7.5L8 3.5L12 7.5" />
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

export function ArrowLeftIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M12.75 8H3.75" />
      <path d="M7.5 4L3.5 8L7.5 12" />
    </svg>
  );
}

export function CopyIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.6" />
      <path d="M3 10.5V4.6A1.6 1.6 0 0 1 4.6 3h5.9" />
    </svg>
  );
}

export function CheckIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M3.25 8.5L6.5 11.75L12.75 4.75" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14, className }) {
  return (
    <svg {...baseProps} width={size} height={size} className={className}>
      <path d="M4 6.25L8 10.25L12 6.25" />
    </svg>
  );
}

export function GitHubIcon({ size = 18, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.08 8.22C14.37 8.22 13.45 9.16 12.98 9.91V8.5H9.6C9.64 9.44 9.6 19.5 9.6 19.5H12.98V13.36C12.98 13.02 13.01 12.69 13.11 12.45C13.38 11.78 13.99 11.09 15.02 11.09C16.36 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
    </svg>
  );
}

export function LeetCodeIcon({ size = 18, className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13.48 2.13a1.15 1.15 0 0 1 1.62 0l.4.4a1.15 1.15 0 0 1 0 1.63l-2.37 2.38 3.63 3.63a1.15 1.15 0 1 1-1.62 1.63l-3.63-3.64-4.23 4.24a2.86 2.86 0 0 0 0 4.04l2.73 2.74a2.86 2.86 0 0 0 4.04 0l2.74-2.74a1.15 1.15 0 0 1 1.62 1.63l-2.73 2.74a5.16 5.16 0 0 1-7.3 0l-2.73-2.74a5.16 5.16 0 0 1 0-7.3l7.83-7.86zm-2.3 10.6h8.7a1.15 1.15 0 1 1 0 2.3h-8.7a1.15 1.15 0 1 1 0-2.3z" />
    </svg>
  );
}

/* Display icons for Standards section (sleek architectural stroke at large scale) */
const displayProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: 'false',
};

export function ClarityIcon({ size = 84, className }) {
  return (
    <svg {...displayProps} width={size} height={size} className={className}>
      <path d="M4 24s7.5-13 20-13 20 13 20 13-7.5 13-20 13S4 24 4 24Z" />
      <circle cx="24" cy="24" r="6.5" />
      <circle cx="24" cy="24" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PrecisionIcon({ size = 84, className }) {
  return (
    <svg {...displayProps} width={size} height={size} className={className}>
      <circle cx="24" cy="24" r="14" />
      <circle cx="24" cy="24" r="5" />
      <path d="M24 5v7M24 36v7M5 24h7M36 24h7" />
    </svg>
  );
}

export function ResilienceIcon({ size = 84, className }) {
  return (
    <svg {...displayProps} width={size} height={size} className={className}>
      <path d="M24 5L8 11.5v11.7c0 10 6.8 16.9 16 19.8 9.2-2.9 16-9.8 16-19.8V11.5L24 5Z" />
      <path d="M17.5 24.5l4.5 4.5 9-9.5" />
    </svg>
  );
}

export function SpeedIcon({ size = 84, className }) {
  return (
    <svg {...displayProps} width={size} height={size} className={className}>
      <path d="M27.5 5L11 26.5h12.5L20.5 43 37 21.5H24.5L27.5 5Z" />
    </svg>
  );
}
