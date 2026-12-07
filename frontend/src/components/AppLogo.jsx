export const APP_NAME = "Cyvion-Chat";

export function AppLogo({ className = "", size = 32, alt = APP_NAME }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`shrink-0 select-none ${className}`}
    >
      <rect width="40" height="40" rx="11" fill="#18181B" />
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        fill="none"
        stroke="rgba(255,255,255,0.12)"
        strokeWidth="1.5"
      />
      <path
        d="M26.9 14.6A8.8 8.8 0 1 0 14.3 26.7L11.4 29.4L17.3 28.3A8.8 8.8 0 0 0 26.9 25.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.5" cy="20" r="2.3" fill="#10B981" />
    </svg>
  );
}
