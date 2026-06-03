import clsx from "clsx";
import type { HTMLAttributes } from "react";

type TagProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "muted";
};

export function Tag({ children, className, tone = "default", ...rest }: TagProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2 py-1 text-xs font-medium",
        tone === "default"
          ? "bg-slate-100 text-slate-800"
          : "bg-slate-50 text-slate-500",
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

