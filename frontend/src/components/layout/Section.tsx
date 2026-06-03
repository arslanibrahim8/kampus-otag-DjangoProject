import type { PropsWithChildren, ReactNode } from "react";
import { Container } from "./Container";
import clsx from "clsx";

type SectionProps = PropsWithChildren<{
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  spacing?: "sm" | "md" | "lg";
  id?: string;
  className?: string;
}>;

const spacingMap = {
  sm: "py-8 sm:py-10",
  md: "py-12 sm:py-16",
  lg: "py-16 sm:py-24",
};

export function Section({
  eyebrow,
  title,
  description,
  align = "left",
  spacing = "md",
  id,
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={clsx(spacingMap[spacing], className)}>
      <Container>
        <div
          className={clsx(
            "flex flex-col gap-3",
            align === "center" && "text-center items-center"
          )}
        >
          {eyebrow && <span className="text-xs font-semibold uppercase tracking-wide text-brand-accent">{eyebrow}</span>}
          <h2 className="text-2xl font-bold text-brand sm:text-3xl">{title}</h2>
          {description && <p className="max-w-2xl text-base text-slate-600">{description}</p>}
        </div>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

