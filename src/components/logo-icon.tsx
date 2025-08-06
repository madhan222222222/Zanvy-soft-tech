
export const LogoIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 text-primary"
    >
      {/* Human Head Silhouette */}
      <path d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
      <path d="M12 14c-3.87 0-7 1.34-7 3v1h14v-1c0-1.66-3.13-3-7-3Z" />
      
      {/* AI Brain/Circuit Lines */}
      <path d="M12 7v-2" />
      <path d="M9 9.5h-2" />
      <path d="M15 9.5h2" />
      <path d="M10.5 12.5l-1.5 1" />
      <path d="M13.5 12.5l1.5 1" />

      {/* Small circle nodes */}
      <circle cx="12" cy="4" r="0.5" fill="currentColor" />
      <circle cx="6" cy="9.5" r="0.5" fill="currentColor" />
      <circle cx="18" cy="9.5" r="0.5" fill="currentColor" />
      <circle cx="8" cy="14" r="0.5" fill="currentColor" />
      <circle cx="16" cy="14" r="0.5" fill="currentColor" />
    </svg>
);
