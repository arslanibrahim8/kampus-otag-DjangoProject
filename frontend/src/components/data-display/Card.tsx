import clsx from "clsx";
import type { PropsWithChildren, ReactNode } from "react";

type CardProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
  tags?: string[];
  meta?: ReactNode;
  media?: ReactNode;
  onClick?: () => void;
}>;

export function Card({ title, subtitle, tags, meta, media, onClick, children }: CardProps) {
  return (
    <article
      className={clsx(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
        onClick && "cursor-pointer"
      )}
      onClick={onClick}
    >
      {media && <div className="aspect-[16/9] overflow-hidden bg-slate-100">{media}</div>}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold text-brand">{title}</h3>
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
          {meta}
        </div>
        {tags && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {children && <div className="text-sm text-slate-600">{children}</div>}
      </div>
    </article>
  );
}

