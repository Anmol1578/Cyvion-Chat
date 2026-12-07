import { Avatar, Button } from "@heroui/react";
import { ArrowRightIcon, UsersIcon } from "lucide-react";
import { getInitials } from "../../hooks/useSelectedConversation";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import { AppLogo } from "../AppLogo";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";

function ChatSectionArtwork() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Theme-adaptive architectural grid (works in both light and dark mode) */}
      <div
        className="absolute inset-0 text-foreground/[0.045] dark:text-foreground/[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 30%, transparent 100%)",
        }}
      />

      {/* Full-canvas minimalist line-art illustration */}
      <svg
        viewBox="0 0 1200 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full text-foreground/[0.07] dark:text-foreground/[0.08]"
      >
        {/* Flowing horizon contour waves across bottom */}
        <path
          d="M-60 620 C 180 540, 360 680, 610 595 C 830 520, 1020 630, 1260 545"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M-60 655 C 200 580, 390 710, 640 628 C 860 555, 1040 660, 1260 580"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M-60 690 C 220 620, 420 740, 670 662 C 890 592, 1060 690, 1260 618"
          stroke="currentColor"
          strokeWidth="0.9"
        />

        {/* Subtle concentric orbital rings */}
        <circle
          cx="600"
          cy="360"
          r="270"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle cx="600" cy="360" r="390" stroke="currentColor" strokeWidth="0.8" />

        {/* Left side: paper plane & curved trail */}
        <g className="text-accent/35 dark:text-accent/30">
          <path
            d="M210 215 L278 186 L245 248 L232 226 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M278 186 L232 226"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M95 310 C 138 292, 174 268, 202 238"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
        </g>

        {/* Left-lower geometric node & star */}
        <circle
          cx="155"
          cy="475"
          r="34"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 5"
        />
        <circle cx="155" cy="475" r="12" stroke="currentColor" strokeWidth="1.1" />
        <path
          d="M285 410 C 285 430, 302 446, 322 446 C 302 446, 285 462, 285 482 C 285 462, 268 446, 248 446 C 268 446, 285 430, 285 410 Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="text-accent/30"
        />

        {/* Right side: speech-bubble arc & star */}
        <g className="text-accent/35 dark:text-accent/30">
          <path
            d="M1018 228 A42 42 0 1 0 956 286 L942 300 L972 294 A42 42 0 0 0 1018 278"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="1020" cy="253" r="4" fill="currentColor" />
          <path
            d="M915 170 C 915 186, 928 198, 944 198 C 928 198, 915 210, 915 226 C 915 210, 902 198, 886 198 C 902 198, 915 186, 915 170 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </g>

        {/* Right-lower dashed orbit & paper plane */}
        <circle
          cx="1030"
          cy="470"
          r="40"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="3 5"
        />
        <path
          d="M930 500 C 965 488, 995 470, 1020 448"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          strokeLinecap="round"
          className="text-accent/25"
        />
      </svg>
    </div>
  );
}

export function NoConversationPlaceholder() {
  const authUser = useAuthStore((state) => state.authUser);
  const onlineUsers = useAuthStore((state) => state.onlineUsers);
  const users = useChatStore((state) => state.users);
  const setActiveConversationId = useChatStore(
    (state) => state.setActiveConversationId,
  );
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);

  const firstName = authUser?.fullName?.split(" ")[0] || "there";
  const onlinePeers = users.filter(
    (u) => u._id !== authUser?._id && onlineUsers.includes(u._id),
  );
  const quickContacts = (onlinePeers.length > 0 ? onlinePeers : users).slice(
    0,
    4,
  );

  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#F7F7F5]/65 px-6 py-12 text-center dark:bg-background">
      <ChatSectionArtwork />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <AppLogo size={44} className="rounded-xl shadow-xs" alt="" />

        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
          Welcome back,{" "}
          <span className="font-editorial text-[1.15em] font-normal italic text-muted">
            {firstName}.
          </span>
        </h2>

        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Select a conversation from the sidebar, or pick someone below to start
          a new thread.
        </p>

        {quickContacts.length > 0 ? (
          <div className="mt-7 w-full">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              {onlinePeers.length > 0 ? "Online now" : "Quick start"}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {quickContacts.map((person) => {
                const isOnline = onlineUsers.includes(person._id);
                return (
                  <button
                    key={person._id}
                    type="button"
                    onClick={() => setActiveConversationId(person._id)}
                    className="group flex items-center gap-2.5 rounded-xl border border-border bg-background/90 px-3 py-2 text-left shadow-2xs backdrop-blur-xs transition-all hover:border-foreground/20 hover:bg-background"
                  >
                    <AvatarWithOnlineIndicator isOnline={isOnline}>
                      <Avatar className="size-8.5 shrink-0">
                        <Avatar.Image
                          alt={person.fullName}
                          src={person.profilePic}
                        />
                        <Avatar.Fallback className="text-[11px] font-semibold">
                          {getInitials(person.fullName)}
                        </Avatar.Fallback>
                      </Avatar>
                    </AvatarWithOnlineIndicator>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {person.fullName}
                      </p>
                      <p className="truncate text-[10.5px] text-muted">
                        {isOnline ? "Active now" : "Start chat"}
                      </p>
                    </div>
                    <ArrowRightIcon className="size-3.5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <Button
          size="sm"
          variant="secondary"
          className="mt-6 rounded-xl"
          onPress={() => setSidebarTab("users")}
        >
          <UsersIcon className="size-4" aria-hidden />
          Browse all people
        </Button>
      </div>
    </div>
  );
}
