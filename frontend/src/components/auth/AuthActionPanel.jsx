import { useClerk } from "@clerk/react";
import { Button } from "@heroui/react";
import { ArrowRightIcon, LockIcon } from "lucide-react";
import { useState } from "react";
import { AuthCardShell } from "./AuthCardShell";

const AFTER_AUTH = "/";

const highlights = [
  "Real-time delivery",
  "Photo & video sharing",
  "Secured by Clerk",
];

export function AuthActionPanel() {
  const clerk = useClerk();
  const [mode, setMode] = useState("signin");

  const isSignIn = mode === "signin";

  const handleContinue = () => {
    if (isSignIn) {
      clerk.openSignIn({
        fallbackRedirectUrl: AFTER_AUTH,
        forceRedirectUrl: AFTER_AUTH,
      });
    } else {
      clerk.openSignUp({
        fallbackRedirectUrl: AFTER_AUTH,
        forceRedirectUrl: AFTER_AUTH,
      });
    }
  };

  return (
    <AuthCardShell>
      {/* Editorial Heading */}
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400 dark:text-zinc-500">
          {isSignIn ? "Welcome back" : "Get started"}
        </p>

        <h1 className="mt-3 text-[2.2rem] font-semibold leading-[1.12] tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-[2.65rem]">
          {isSignIn ? "Thoughtful conversations, " : "Start your conversations, "}
          <span className="font-editorial text-[1.14em] font-normal italic text-zinc-600 dark:text-zinc-400">
            {isSignIn ? "effortlessly in sync." : "built for clarity."}
          </span>
        </h1>

        <p className="mx-auto mt-3.5 max-w-sm text-[15px] leading-relaxed text-zinc-500 dark:text-zinc-400">
          {isSignIn
            ? "Sign in to access your messages, contacts, and shared media."
            : "Create an account in seconds to start messaging in real time."}
        </p>
      </div>

      {/* Calm Underline Tabs */}
      <div
        role="tablist"
        aria-label="Authentication mode"
        className="mx-auto mt-9 flex max-w-xs border-b border-zinc-200 dark:border-zinc-800"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isSignIn}
          onClick={() => setMode("signin")}
          className={`flex-1 border-b-2 pb-2.5 text-sm font-medium transition-colors ${
            isSignIn
              ? "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100"
              : "border-transparent text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={!isSignIn}
          onClick={() => setMode("signup")}
          className={`flex-1 border-b-2 pb-2.5 text-sm font-medium transition-colors ${
            !isSignIn
              ? "border-zinc-900 text-zinc-900 dark:border-zinc-100 dark:text-zinc-100"
              : "border-transparent text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300"
          }`}
        >
          Register
        </button>
      </div>

      {/* Primary CTA */}
      <div className="mx-auto mt-6 max-w-xs">
        <Button
          fullWidth
          size="lg"
          variant="primary"
          className="group h-11.5 rounded-xl bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          onPress={handleContinue}
        >
          <span className="flex items-center justify-center gap-2">
            {isSignIn ? "Continue to sign in" : "Continue to register"}
            <ArrowRightIcon
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
        </Button>

        <p className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
          {isSignIn ? "New to Cyvion-Chat? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => setMode(isSignIn ? "signup" : "signin")}
            className="font-medium text-zinc-900 underline-offset-2 hover:underline dark:text-zinc-100"
          >
            {isSignIn ? "Register" : "Sign in"}
          </button>
        </p>
      </div>

      {/* Quiet footer highlights */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-zinc-200/80 pt-6 text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
        {highlights.map((label, idx) => (
          <span key={label} className="inline-flex items-center gap-1.5">
            {idx === 2 ? <LockIcon className="size-3" aria-hidden /> : null}
            {label}
          </span>
        ))}
      </div>
    </AuthCardShell>
  );
}
