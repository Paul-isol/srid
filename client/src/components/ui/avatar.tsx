import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  name?: string;
  fallback?: string;
  className?: string;
}

export function getInitials(name?: string): string {
  if (!name) return "U";
  const parts = name.trim().split(" ").filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, name, fallback, className, ...props }, ref) => {
    const [imageError, setImageError] = React.useState(false);
    const initials = fallback || getInitials(name);

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex shrink-0 overflow-hidden rounded-full w-9 h-9 items-center justify-center bg-gradient-to-tr from-neutral-800 to-neutral-700 text-white font-medium text-xs border border-white/20 shadow-sm select-none",
          className
        )}
        {...props}
      >
        {src && !imageError ? (
          <img
            src={src}
            alt={name || "User Avatar"}
            onError={() => setImageError(true)}
            className="aspect-square h-full w-full object-cover"
          />
        ) : (
          <span className="leading-none tracking-wider">{initials}</span>
        )}
      </div>
    );
  }
);

Avatar.displayName = "Avatar";
