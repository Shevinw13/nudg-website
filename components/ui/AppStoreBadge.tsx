import { APP_STORE_URL } from "@/lib/constants";

interface AppStoreBadgeProps {
  className?: string;
  height?: number;
}

/**
 * Apple's official black "Download on the App Store" badge.
 * The SVG in /public/images/app-store-badge.svg is unmodified from Apple.
 * Do not recolor, crop, or alter it.
 */
export function AppStoreBadge({ className = "", height = 48 }: AppStoreBadgeProps) {
  const width = Math.round((height * 119.66407) / 40);
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download Nudgli on the App Store"
      className={`inline-block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal ${className}`.trim()}
    >
      <img
        src="/images/app-store-badge.svg"
        alt="Download on the App Store"
        width={width}
        height={height}
        style={{ height, width: "auto" }}
      />
    </a>
  );
}
