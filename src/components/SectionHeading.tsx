"use client";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-center", className)}>
      <div className="mx-auto mb-4 flex items-center justify-center gap-3">
        <div className="h-px w-12 bg-[#d4a574]" />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4a574]">
          ✦
        </span>
        <div className="h-px w-12 bg-[#d4a574]" />
      </div>
      <h2
        className={cn(
          "font-heading text-3xl font-bold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-[#0c4a6e]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mx-auto mt-4 max-w-2xl text-base leading-relaxed",
            light ? "text-gray-300" : "text-gray-600"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
