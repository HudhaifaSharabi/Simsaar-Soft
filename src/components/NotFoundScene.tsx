"use client";

type SceneVariant = "background" | "panel";

export function NotFoundScene({ variant = "background" }: { variant?: SceneVariant }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[28px] border border-white/10 ${
        variant === "background" ? "opacity-80" : "opacity-95"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111325,#05020c_65%,#020006_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(56,189,248,0.2),rgba(234,179,8,0.05))]" />
      <div className="absolute inset-[12%] rounded-[22px] border border-white/10 bg-black/30 backdrop-blur-sm" />

      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-[18px] border border-white/15 bg-black/50 shadow-[0_25px_60px_rgba(2,6,23,0.4)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-[4.5rem] font-black tracking-widest text-white/90">404</div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-[260px] w-[260px] rounded-full border border-white/10" />
        <div className="absolute h-[200px] w-[200px] rounded-full border border-white/10 border-dashed opacity-50" />
        <div className="absolute h-[140px] w-[140px] rounded-full border border-white/5 opacity-40" />
        <div className="absolute h-[90px] w-[90px] rounded-full border border-white/5 opacity-30" />
      </div>

      <div className="absolute inset-0">
        {[0, 90, 180, 270].map((angle) => (
          <div
            key={angle}
            className="absolute left-1/2 top-1/2 h-[120px] w-px -translate-x-1/2 bg-gradient-to-b from-cyan-200/50 to-transparent"
            style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}
          />
        ))}
      </div>
    </div>
  );
}

export default NotFoundScene;
