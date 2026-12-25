export function LogoIcon({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const pixelSizes = {
    sm: "h-7 w-7",
    md: "h-9 w-9",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  const dimension = pixelSizes[size] || pixelSizes.md;

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 ${dimension} ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-sm select-none"
      >
        <rect
          x="3"
          y="3"
          width="94"
          height="94"
          rx="24"
          className="fill-surface stroke-line-strong"
          strokeWidth="4"
        />

        <text
          x="48"
          y="67"
          textAnchor="middle"
          fontFamily="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
        >
          <tspan fontSize="54" fontWeight="900" className="fill-ink">
            T
          </tspan>
          <tspan fontSize="34" fontWeight="800" dx="1" dy="-12" className="fill-ink">
            S
          </tspan>
        </text>
      </svg>
    </div>
  );
}
