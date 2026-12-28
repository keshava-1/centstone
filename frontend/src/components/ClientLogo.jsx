import { useState } from 'react';

const CLIENT_MARKS = {
  'State of Delaware': {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3L4.5 6.5v5.6c0 4.6 3.2 8.2 7.5 9.4 4.3-1.2 7.5-4.8 7.5-9.4V6.5L12 3z" />
        <path d="M12 8.2v6.6M8.7 11.5h6.6" stroke="#F2101C" />
      </g>
    ),
  },
  'State of South Carolina': {
    bg: '#F2101C',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19.5V10" />
        <path d="M12 10c-2.8-1-4.8-0.2-6 1.5" />
        <path d="M12 10c2.8-1 4.8-0.2 6 1.5" />
        <path d="M12 10c-2-2.6-1.5-4.8 0-6.2 1.5 1.4 2 3.6 0 6.2z" />
        <path d="M18.2 6.8a2.2 2.2 0 1 1-2.5 2.5" />
      </g>
    ),
  },
  'Federal Way Public School': {
    bg: '#F5F5F5',
    fg: '#060606',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3.5 9.5L12 5l8.5 4.5L12 14 3.5 9.5z" />
        <path d="M7 11.6v4.2c0 1.4 2.2 2.7 5 2.7s5-1.3 5-2.7v-4.2" />
        <path d="M20.5 9.5v5" stroke="#F2101C" />
      </g>
    ),
  },
  'Rite Aid': {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g>
        <path
          d="M12 3.5l7 3v5.2c0 4.3-3 7.7-7 8.8-4-1.1-7-4.5-7-8.8V6.5l7-3z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 8v8M8 12h8"
          fill="none"
          stroke="#F2101C"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  'Recover Care': {
    bg: '#FFFFFF',
    fg: '#060606',
    border: true,
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 19.2S4.8 14.8 4.8 9.4A4.1 4.1 0 0 1 12 6.8a4.1 4.1 0 0 1 7.2 2.6c0 5.4-7.2 9.8-7.2 9.8z" />
        <path d="M7.8 11.5h2.2l1.2-2.2 1.6 4.2 1.2-2h2.2" stroke="#F2101C" />
      </g>
    ),
  },
  'Power Back': {
    bg: '#F2101C',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 14.5l6.5-6.5 6.5 6.5" />
        <path d="M8.5 18l3.5-3.5 3.5 3.5" opacity="0.85" />
        <path d="M12 5.5v0.01" strokeWidth="2.8" />
      </g>
    ),
  },
  'Opco Skilled': {
    bg: '#141414',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5l7.4 4.2v8.6L12 20.5l-7.4-4.2V7.7L12 3.5z" />
        <circle cx="12" cy="12" r="2.8" stroke="#F2101C" />
      </g>
    ),
  },
  'Ahava Healthcare': {
    bg: '#F5F5F5',
    fg: '#060606',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18.8S5 14.4 5 9.2a3.8 3.8 0 0 1 7-2 3.8 3.8 0 0 1 7 2c0 5.2-7 9.6-7 9.6z" />
        <path d="M12 10.2v3.8M10.1 12.1h3.8" stroke="#F2101C" />
      </g>
    ),
  },
  'Autumn Lake': {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4c3.6 2.2 5.2 5.4 5.2 8.2a5.2 5.2 0 0 1-10.4 0C6.8 9.4 8.4 6.2 12 4z" />
        <path d="M12 8.5v8.5" />
        <path d="M5.5 19.5c2-1.2 4.5-1.2 6.5 0s4.5 1.2 6.5 0" stroke="#F2101C" />
      </g>
    ),
  },
  'Blue Sky Therapy': {
    bg: '#FFFFFF',
    fg: '#060606',
    border: true,
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5h15" />
        <path d="M7 16.5a5 5 0 0 1 10 0" stroke="#F2101C" />
        <path d="M12 5.5v2.2M6.4 8.1l1.5 1.5M17.6 8.1l-1.5 1.5" />
      </g>
    ),
  },
  Genesis: {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 8.2A7 7 0 1 0 19 12h-6.5" />
        <circle cx="12" cy="12" r="1.4" fill="#F2101C" stroke="none" />
      </g>
    ),
  },
  'Yes Care': {
    bg: '#F2101C',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="7.8" />
        <path d="M8.5 12.2l2.4 2.4 4.8-5.1" />
      </g>
    ),
  },
  Sagora: {
    bg: '#F5F5F5',
    fg: '#060606',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.8l2.3 5 5.4.6-4 3.7 1.1 5.4L12 15.8l-4.8 2.7 1.1-5.4-4-3.7 5.4-.6L12 3.8z" stroke="#F2101C" />
      </g>
    ),
  },
  Ucompli: {
    bg: '#141414',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5v6a5.5 5.5 0 0 0 11 0v-6" />
        <path d="M9.6 12.4l1.9 1.9 3.6-3.8" stroke="#F2101C" />
      </g>
    ),
  },
  'Quest Global': {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="7.5" />
        <ellipse cx="12" cy="12" rx="3.4" ry="7.5" />
        <path d="M4.8 12h14.4" />
        <path d="M15.8 15.8l3.1 3.1" stroke="#F2101C" strokeWidth="2.2" />
      </g>
    ),
  },
  'Career Staff Unlimited': {
    bg: '#FFFFFF',
    fg: '#060606',
    border: true,
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="7.5" r="2.6" />
        <path d="M6.2 18.8c0-3 2.6-5.2 5.8-5.2s5.8 2.2 5.8 5.2" />
        <path d="M16.5 6.8l2 2 2.5-2.5" stroke="#F2101C" />
      </g>
    ),
  },
  Sequoia: {
    bg: '#F5F5F5',
    fg: '#060606',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4.2l5 6.2h-2.8l3.8 5.2H6l3.8-5.2H7l5-6.2z" />
        <path d="M12 15.6v4.2" stroke="#F2101C" />
      </g>
    ),
  },
  Benchmark: {
    bg: '#060606',
    fg: '#FFFFFF',
    render: () => (
      <g fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 18.5V13" />
        <path d="M11 18.5V9.5" />
        <path d="M16.5 18.5V5.5" stroke="#F2101C" />
        <path d="M4 18.5h16" strokeWidth="1.8" />
      </g>
    ),
  },
};

function getInitials(name = '') {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function ClientLogo({ client, size = 'md', className = '' }) {
  const [imageFailed, setImageFailed] = useState(false);

  const dimensionClass =
    size === 'sm' ? 'w-10 h-10 rounded-lg' : 'w-12 h-12 rounded-xl';
  const svgSizeClass = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  if (client?.logo && !imageFailed) {
    return (
      <div
        className={`${dimensionClass} bg-white border border-border flex items-center justify-center overflow-hidden p-1.5 shrink-0 ${className}`}
      >
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          width={size === 'sm' ? 40 : 48}
          height={size === 'sm' ? 40 : 48}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  const mark = CLIENT_MARKS[client?.name];

  if (!mark) {
    return (
      <div
        aria-hidden="true"
        className={`${dimensionClass} bg-ink-950 text-white font-display font-medium text-sm flex items-center justify-center shrink-0 shadow-xs ${className}`}
      >
        {getInitials(client?.name)}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      style={{ backgroundColor: mark.bg, color: mark.fg }}
      className={`${dimensionClass} flex items-center justify-center shrink-0 shadow-xs ${
        mark.border ? 'border border-border' : 'ring-1 ring-inset ring-black/10'
      } ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className={svgSizeClass}
        aria-hidden="true"
      >
        {mark.render()}
      </svg>
    </div>
  );
}
