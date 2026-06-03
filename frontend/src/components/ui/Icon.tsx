import clsx from "clsx";
import type { SVGProps } from "react";
import type { IconName } from "../../types/icons";

type IconProps = SVGProps<SVGSVGElement> & {
  name: IconName;
  className?: string;
};

const paths: Record<IconName, JSX.Element> = {
  compass: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m14.5 9.5-2.4 5-3.6-1.6 6-3.4Z" />
    </>
  ),
  scales: (
    <>
      <path d="M7 20h10" />
      <path d="M12 4v16" />
      <path d="M3 12h6" />
      <path d="M15 12h6" />
      <path d="M8 12c0 1.5-1 3-2.5 3S3 13.5 3 12" />
      <path d="M21 12c0 1.5-1 3-2.5 3s-2.5-1.5-2.5-3" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3v3" />
      <path d="M12 18v3" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
      <path d="M5.6 5.6 7.8 7.8" />
      <path d="M16.2 16.2 18.4 18.4" />
      <path d="M5.6 18.4 7.8 16.2" />
      <path d="M16.2 7.8 18.4 5.6" />
      <path d="m9 12 3-3 3 3-3 3-3-3Z" />
    </>
  ),
  "shield-check": (
    <>
      <path d="M12 3 5 6v6c0 5 7 9 7 9s7-4 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  chat: (
    <>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 20l1.9-4.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
      <path d="M8 12h.01" />
      <path d="M12 12h.01" />
      <path d="M16 12h.01" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  "badge-check": (
    <>
      <path d="M7.5 4.21a5 5 0 0 1 9 0l1.46 2.92a2 2 0 0 0 1.5 1.07l3.23.47a2 2 0 0 1 1.11 3.41l-2.34 2.28a2 2 0 0 0-.57 1.77l.55 3.21a2 2 0 0 1-2.9 2.11l-2.89-1.52a2 2 0 0 0-1.86 0l-2.89 1.52a2 2 0 0 1-2.9-2.11l.55-3.21a2 2 0 0 0-.57-1.77l-2.34-2.28a2 2 0 0 1 1.11-3.41l3.23-.47a2 2 0 0 0 1.5-1.07Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

export function Icon({ name, className, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clsx("h-6 w-6 text-brand-soft", className)}
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

