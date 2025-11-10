"use client";

import { cn } from "@/lib/utils";

type SkeletonProps = {
  className?: string;
};

export function SkeletonCard({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/10 dark:bg-black/20 backdrop-blur p-4 animate-pulse space-y-4",
        className
      )}
      aria-busy="true"
    >
      <div className="h-40 w-full rounded-xl bg-white/5 dark:bg-white/10" />
      <div className="space-y-2">
        <div className="h-4 w-3/4 rounded-full bg-white/10" />
        <div className="h-4 w-1/2 rounded-full bg-white/10" />
      </div>
    </div>
  );
}

export function SkeletonSection({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/10 bg-white/10 dark:bg-black/20 backdrop-blur p-6 animate-pulse space-y-4",
        className
      )}
      aria-busy="true"
    >
      <div className="h-5 w-1/3 rounded-full bg-white/10" />
      <div className="h-4 w-2/3 rounded-full bg-white/10" />
      <div className="h-4 w-3/4 rounded-full bg-white/10" />
      <div className="mt-4 h-10 w-32 rounded-full bg-white/10" />
    </div>
  );
}

