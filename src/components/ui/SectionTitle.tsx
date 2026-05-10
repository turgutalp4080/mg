import type { ReactNode } from "react";

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionTitleProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div
      className={[
        "flex flex-col gap-4",
        alignment,
        "max-w-3xl",
        align === "center" ? "mx-auto" : "",
        className ?? "",
      ].join(" ")}
    >
      {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle ? (
        <p className="text-base sm:text-lg text-white/70 leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

export default SectionTitle;
