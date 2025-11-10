"use client";

import { useMemo } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Size = "sm" | "md" | "lg";

type StarRatingProps = {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  allowHalf?: boolean;
  size?: Size;
  className?: string;
  id?: string;
};

const sizeMap: Record<Size, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const labels = ["سيئ", "ضعيف", "مقبول", "جيد", "ممتاز"];

function StarGlyph({
  percent,
  size,
}: {
  percent: number;
  size: Size;
}) {
  const sizeClass = sizeMap[size];
  return (
    <span className="relative inline-flex text-white/20">
      <Star
        className={cn(sizeClass, "text-white/20")}
        strokeWidth={1.2}
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${percent}%` }}
      >
        <Star
          className={cn(
            sizeClass,
            "text-[var(--brand-primary)] fill-[var(--brand-primary)]"
          )}
          strokeWidth={1.1}
          aria-hidden="true"
        />
      </span>
    </span>
  );
}

export default function StarRating({
  value,
  onChange,
  readOnly = false,
  allowHalf = true,
  size = "md",
  className,
  id,
}: StarRatingProps) {
  const safeValue = Math.max(0, Math.min(5, value));

  const percentages = useMemo(
    () =>
      Array.from({ length: 5 }).map((_, index) => {
        const diff = safeValue - index;
        const clamped = Math.max(0, Math.min(1, diff));
        return Number((clamped * 100).toFixed(2));
      }),
    [safeValue]
  );

  const handleKey = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!onChange) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      onChange(Math.max(1, Math.round((safeValue - 0.5) * 2) / 2));
    }
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      onChange(Math.min(5, Math.round((safeValue + 0.5) * 2) / 2));
    }
  };

  const renderInteractive = () => (
    <div
      id={id}
      className={cn(
        "flex items-center gap-1 text-base text-[var(--brand-primary)]",
        className
      )}
      role="radiogroup"
      aria-label="تقييم النجوم"
    >
      {percentages.map((percent, index) => {
        const starValue = index + 1;
        const isActive = safeValue >= starValue;
        return (
          <button
            key={starValue}
            type="button"
            role="radio"
            aria-label={labels[index]}
            aria-checked={isActive}
            className="relative rounded-md border border-transparent p-0.5 transition hover:border-[var(--brand-primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--brand-primary)]"
            onClick={(event) => {
              if (!onChange) return;
              let nextValue = starValue;
              if (allowHalf) {
                const rect = event.currentTarget.getBoundingClientRect();
                const offset =
                  event.nativeEvent instanceof MouseEvent
                    ? event.nativeEvent.offsetX
                    : rect.width;
                const isHalf = offset < rect.width / 2;
                nextValue = index + (isHalf ? 0.5 : 1);
              }
              onChange(nextValue);
            }}
            onKeyDown={handleKey}
          >
            <StarGlyph percent={percent} size={size} />
          </button>
        );
      })}
    </div>
  );

  if (!readOnly && onChange) {
    return renderInteractive();
  }

  return (
    <div
      id={id}
      className={cn(
        "flex items-center gap-1 text-[var(--brand-primary)]",
        className
      )}
      role="img"
      aria-label={`تقييم ${safeValue} من 5`}
    >
      {percentages.map((percent, index) => (
        <StarGlyph key={index} percent={percent} size={size} />
      ))}
    </div>
  );
}

