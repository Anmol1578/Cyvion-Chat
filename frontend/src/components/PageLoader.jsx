import { APP_NAME, AppLogo } from "./AppLogo";

const PageLoader = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${APP_NAME}`}
      className="relative flex h-dvh flex-col items-center justify-center overflow-hidden bg-[#F7F7F5] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100"
    >
      {/* Subtle architectural grid matching AuthPage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(24,24,27,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(24,24,27,0.035) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 55% at 50% 50%, #000 20%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 60% 55% at 50% 50%, #000 20%, transparent 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <AppLogo size={44} className="rounded-xl shadow-xs" alt="" />

        <p className="mt-4 text-sm font-semibold tracking-tight">
          {APP_NAME}
        </p>

        {/* Sleek indeterminate progress bar */}
        <div className="mt-4 h-0.5 w-36 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className="h-full w-1/2 animate-[loader-slide_1.35s_ease-in-out_infinite] rounded-full bg-zinc-900 dark:bg-zinc-100 motion-reduce:animate-none" />
        </div>

        <p className="mt-3 text-[11px] font-medium tracking-wide text-zinc-400">
          Connecting workspace
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
