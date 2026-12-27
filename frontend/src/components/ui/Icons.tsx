type IconProps = { className?: string };

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const ArrowOut = ({ className = "size-4" }: IconProps) => (
  <svg {...stroke} className={className}><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>
);
export const HandshakeIcon = ({ className = "size-6" }: IconProps) => (
  <svg {...stroke} strokeWidth={1.3} className={className}>
    <path d="m11 17 2 2a1 1 0 1 0 3-3M14 14l2.500 2.500a1 1 0 1 0 3-3l-3.880-3.880a3 3 0 0 0-4.240 0l-.880.880a1 1 0 1 1-3-3l2.810-2.810a5.790 5.790 0 0 1 7.060-.870l.470.280a2 2 0 0 0 1.420.250L21 4M21 3l1 11h-2M3 3 2 14l6.500 6.500a1 1 0 1 0 3-3M3 4h8" />
  </svg>
);
export const MailIcon = ({ className = "size-5" }: IconProps) => (
  <svg {...stroke} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
);
export const WaveIcon = ({ className = "size-6" }: IconProps) => (
  <svg {...stroke} className={className}>
    <path d="M7.5 12.5 5.2 8.6a1.4 1.4 0 0 1 2.4-1.4l3 5M10.300 11.700 7 6a1.400 1.400 0 0 1 2.400-1.400l3.600 6.200M13 10.800 10.400 6.300a1.400 1.400 0 0 1 2.400-1.400l4.200 7.200.4-2.400a1.500 1.500 0 0 1 2.900.7l-.8 5.600a6 6 0 0 1-11.100 2.300L6 14.200a1.400 1.400 0 0 1 1.500-1.700M16 3.500a5 5 0 0 1 3 2.500M4 17a6 6 0 0 0 2.500 3.500" />
  </svg>
);
export const GitHubIcon = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);
export const LinkedInIcon = ({ className = "size-5" }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);
