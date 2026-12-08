export type SocialName = "facebook" | "instagram" | "youtube" | "x" | "linkedin" | "snapchat" | "tiktok";

export default function SocialIcon({ name, className = "h-4 w-4" }: { name: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14 21v-8h2.7l.4-3H14V8.2c0-.9.3-1.5 1.6-1.5H17V4.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10H8v3h2.6v8H14z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="M4 4l6.7 8.4L4.4 20h2.4l5.1-6.2L17.1 20H20l-6.9-8.7L19.5 4h-2.4l-4.8 5.8L7 4H4z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
          <path d="M8 10.5V17M8 7.2v.1" />
          <path d="M12 17v-3.6a2.4 2.4 0 014.8 0V17" />
        </svg>
      );
    case "snapchat":
      return (
        <svg {...common}>
          <path d="M12 3.2c3 0 4.8 2 4.8 5 0 2.6-.8 3.7-.8 5.3.9.4 1.8.5 1.8 1.3 0 .9-1.8 1.3-2.7 1.8-.5.9-1 1.8-3.1 1.8s-2.6-.9-3.1-1.8c-.9-.5-2.7-.9-2.7-1.8 0-.8.9-.9 1.8-1.3 0-1.6-.8-2.7-.8-5.3 0-3 1.8-5 4.8-5z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M14 4v9.8a3.4 3.4 0 11-2.6-3.3" />
          <path d="M14 4c.5 2.4 2 3.8 4.4 4" />
        </svg>
      );
    default:
      return null;
  }
}
