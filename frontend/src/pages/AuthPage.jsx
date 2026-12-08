import { CheckCheckIcon, ImageIcon, LockIcon, MicIcon, VideoIcon } from "lucide-react";
import { APP_NAME, AppLogo } from "../components/AppLogo";
import { ThemeToggle } from "../components/ThemeToggle";
import { AuthActionPanel } from "../components/auth/AuthActionPanel";

function AuthBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
    >
      {/* Subtle warm ambient tints */}
      <div
        className="absolute -left-24 top-1/4 size-[420px] rounded-full opacity-50 blur-3xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(219, 234, 254, 0.7) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -right-24 bottom-1/4 size-[420px] rounded-full opacity-50 blur-3xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 252, 231, 0.6) 0%, transparent 70%)",
        }}
      />

      {/* Subtle architectural grid with soft radial mask */}
      <div
        className="absolute inset-0 text-zinc-900/[0.045] dark:text-zinc-100/[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 72% at 50% 50%, #000 35%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 78% 72% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      {/* Soft center highlight */}
      <div
        className="absolute left-1/2 top-1/2 size-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full dark:hidden"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(247,247,245,0) 70%)",
        }}
      />
      <div
        className="absolute left-1/2 top-1/2 hidden size-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full dark:block"
        style={{
          background:
            "radial-gradient(circle, rgba(24,24,27,0.75) 0%, rgba(9,9,11,0) 70%)",
        }}
      />

      {/* Subtle concentric hairline rings */}
      <div className="absolute left-1/2 top-1/2 size-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-200/55 dark:border-zinc-800/70 sm:size-[560px]" />
      <div className="absolute left-1/2 top-1/2 size-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-zinc-200/35 dark:border-zinc-800/45 sm:size-[840px]" />

      {/* Quiet peripheral conversation fragments (desktop only) */}
      <div className="mx-auto hidden h-full w-full max-w-[1440px] lg:block">
        <div className="relative h-full w-full">
          {/* Subtle curved connector lines */}
          <svg
            className="absolute inset-0 h-full w-full text-zinc-900/[0.08] opacity-60 dark:text-zinc-100/[0.09]"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 180 220 C 260 280, 120 420, 210 520 C 280 600, 140 680, 220 740"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeDasharray="4 5"
            />
            <path
              d="M 1260 210 C 1180 290, 1320 430, 1210 530 C 1140 610, 1290 690, 1210 750"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeDasharray="4 5"
            />
          </svg>

          {/* Top-left incoming message with avatar */}
          <div className="absolute left-6 top-[16%] flex max-w-[240px] animate-[auth-float-y_6s_ease-in-out_infinite] items-start gap-2.5 rounded-2xl rounded-bl-xs border border-zinc-200/85 bg-white/85 p-3 shadow-[0_4px_16px_rgba(0,0,0,0.03)] backdrop-blur-xs motion-reduce:animate-none dark:border-zinc-800 dark:bg-zinc-900/85 xl:left-12">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[10px] font-semibold text-zinc-700 ring-1 ring-zinc-200/80 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700">
              NK
            </span>
            <div>
              <p className="text-[12px] leading-snug text-zinc-700 dark:text-zinc-200">
                Morning! Ready for the design sync at 11?
              </p>
              <p className="mt-1 text-[10px] text-zinc-400 dark:text-zinc-500">10:42 AM</p>
            </div>
          </div>

          {/* Upper-mid-left voice note pill */}
          <div className="absolute left-[18%] top-[33%] hidden items-center gap-2.5 rounded-2xl border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 xl:flex">
            <span className="flex size-6 items-center justify-center rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
              <MicIcon className="size-3" />
            </span>
            <div className="flex items-center gap-0.5">
              {[3, 6, 4, 8, 5, 7, 3, 5, 4, 6, 3].map((h, i) => (
                <span
                  key={i}
                  className="w-0.5 rounded-full bg-zinc-400 dark:bg-zinc-500"
                  style={{ height: `${h * 2}px` }}
                />
              ))}
            </div>
            <span className="text-[10.5px] font-medium tabular-nums text-zinc-500 dark:text-zinc-400">
              0:14
            </span>
          </div>

          {/* Mid-left subtle typing indicator */}
          <div className="absolute left-10 top-[49%] flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 xl:left-16">
            <span className="flex items-center gap-1">
              <span className="size-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]" />
              <span className="size-1.5 animate-bounce rounded-full bg-zinc-400" />
            </span>
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Sarah is typing
            </span>
          </div>

          {/* Lower-mid-left unread group pill */}
          <div className="absolute bottom-[31%] left-[16%] hidden items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 xl:flex">
            <span className="flex size-5 items-center justify-center rounded-full bg-zinc-900 text-[9.5px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
              3
            </span>
            <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
              Design Team · New messages
            </span>
          </div>

          {/* Bottom-left shared media card */}
          <div className="absolute bottom-[15%] left-6 flex animate-[auth-float-y_7s_ease-in-out_1s_infinite] items-center gap-3 rounded-2xl border border-zinc-200/85 bg-white/85 p-2.5 pr-4 shadow-[0_4px_16px_rgba(0,0,0,0.03)] backdrop-blur-xs motion-reduce:animate-none dark:border-zinc-800 dark:bg-zinc-900/85 xl:left-12">
            <span className="flex size-9 items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 ring-1 ring-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-300 dark:ring-zinc-700">
              <ImageIcon className="size-4" />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-zinc-800 dark:text-zinc-200">
                Shared 2 photos
              </p>
              <p className="text-[10.5px] text-zinc-400 dark:text-zinc-500">2.4 MB · Just now</p>
            </div>
          </div>

          {/* Top-right outgoing reply */}
          <div className="absolute right-6 top-[18%] max-w-[215px] animate-[auth-float-y_6.5s_ease-in-out_0.5s_infinite] rounded-2xl rounded-br-xs border border-zinc-800/10 bg-zinc-900 px-3.5 py-2.5 text-white shadow-[0_6px_18px_rgba(0,0,0,0.08)] motion-reduce:animate-none dark:border-zinc-700 dark:bg-zinc-800 xl:right-14">
            <p className="text-[12px] leading-snug">
              Yes, joining the thread right now.
            </p>
            <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-zinc-400">
              <span>10:43 AM</span>
              <CheckCheckIcon className="size-3 text-emerald-400" />
            </div>
          </div>

          {/* Upper-mid-right video clip pill */}
          <div className="absolute right-[17%] top-[34%] hidden items-center gap-2.5 rounded-2xl border border-zinc-200/80 bg-white/80 px-3 py-2 shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 xl:flex">
            <span className="flex size-6 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              <VideoIcon className="size-3.5" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                walkthrough.mp4
              </p>
              <p className="text-[9.5px] text-zinc-400 dark:text-zinc-500">0:38 · HD</p>
            </div>
          </div>

          {/* Mid-right subtle reaction pill */}
          <div className="absolute right-12 top-[50%] flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/85 px-3 py-1.5 text-xs shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/85 xl:right-20">
            <span>👍</span>
            <span>❤️</span>
            <span className="pl-0.5 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              +3
            </span>
          </div>

          {/* Lower-mid-right encrypted session pill */}
          <div className="absolute bottom-[32%] right-[16%] hidden items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-zinc-500 shadow-[0_2px_10px_rgba(0,0,0,0.025)] backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 xl:flex">
            <LockIcon className="size-3 text-zinc-400" />
            <span>Protected session</span>
          </div>

          {/* Bottom-right active contacts stack */}
          <div className="absolute bottom-[16%] right-6 flex animate-[auth-float-y_7.5s_ease-in-out_1.5s_infinite] items-center gap-2.5 rounded-full border border-zinc-200/85 bg-white/85 py-2 pl-2.5 pr-4 shadow-[0_4px_16px_rgba(0,0,0,0.03)] backdrop-blur-xs motion-reduce:animate-none dark:border-zinc-800 dark:bg-zinc-900/85 xl:right-12">
            <div className="flex -space-x-2">
              <span className="flex size-6 items-center justify-center rounded-full bg-zinc-800 text-[9px] font-semibold text-white ring-2 ring-white dark:ring-zinc-900">
                AC
              </span>
              <span className="flex size-6 items-center justify-center rounded-full bg-zinc-200 text-[9px] font-semibold text-zinc-700 ring-2 ring-white dark:bg-zinc-700 dark:text-zinc-200 dark:ring-zinc-900">
                WL
              </span>
              <span className="flex size-6 items-center justify-center rounded-full bg-emerald-100 text-[9px] font-semibold text-emerald-800 ring-2 ring-white dark:bg-emerald-900 dark:text-emerald-200 dark:ring-zinc-900">
                NK
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              <span className="text-[11.5px] font-medium text-zinc-600 dark:text-zinc-300">
                Active now
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuthPage() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden bg-[#F7F7F5] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <AuthBackground />

      <header className="relative z-10 w-full border-b border-zinc-200/70 bg-[#F7F7F5]/80 px-6 py-3.5 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-950/80 sm:px-10">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AppLogo size={28} className="rounded-lg" alt="" />
            <span className="text-[15px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {APP_NAME}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-zinc-400 dark:text-zinc-500 sm:inline">
              Private messaging
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Mobile/Tablet top messaging cues (hidden on lg where full peripheral layout shows) */}
        <div
          aria-hidden
          className="pointer-events-none flex w-full max-w-md items-center justify-between gap-2 select-none lg:hidden"
        >
          <div className="flex items-center gap-2 rounded-2xl rounded-bl-xs border border-zinc-200/85 bg-white/85 px-2.5 py-1.5 shadow-2xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/85">
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[9px] font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
              NK
            </span>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-300">
              Design sync at 11?
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-zinc-200/85 bg-white/85 py-1 pl-1.5 pr-2.5 shadow-2xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/85">
            <div className="flex -space-x-1.5">
              <span className="flex size-4.5 items-center justify-center rounded-full bg-zinc-800 text-[8px] font-semibold text-white ring-1 ring-white dark:ring-zinc-900">
                AC
              </span>
              <span className="flex size-4.5 items-center justify-center rounded-full bg-emerald-100 text-[8px] font-semibold text-emerald-800 ring-1 ring-white dark:bg-emerald-900 dark:text-emerald-200 dark:ring-zinc-900">
                NK
              </span>
            </div>
            <span className="size-1.5 rounded-full bg-emerald-500" />
            <span className="text-[10.5px] font-medium text-zinc-600 dark:text-zinc-300">
              Active
            </span>
          </div>
        </div>

        <AuthActionPanel />

        {/* Mobile/Tablet bottom messaging cues */}
        <div
          aria-hidden
          className="pointer-events-none flex w-full max-w-md items-center justify-between gap-2 select-none lg:hidden"
        >
          <div className="flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/80 px-3 py-1 shadow-2xs backdrop-blur-xs dark:border-zinc-800 dark:bg-zinc-900/80">
            <span className="flex items-center gap-0.5">
              <span className="size-1 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.2s]" />
              <span className="size-1 animate-bounce rounded-full bg-zinc-400 [animation-delay:-0.1s]" />
              <span className="size-1 animate-bounce rounded-full bg-zinc-400" />
            </span>
            <span className="text-[10.5px] font-medium text-zinc-500 dark:text-zinc-400">
              Sarah is typing
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-2xl rounded-br-xs bg-zinc-900 px-3 py-1.5 text-[11px] text-white shadow-xs dark:bg-zinc-800">
            <span>Joining now</span>
            <CheckCheckIcon className="size-3 text-emerald-400" />
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-5 text-center text-xs text-zinc-400 dark:text-zinc-600">
        &copy; {new Date().getFullYear()} {APP_NAME}
      </footer>
    </div>
  );
}

export default AuthPage;
