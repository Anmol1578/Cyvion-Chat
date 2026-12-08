import { Avatar, Button } from "@heroui/react";
import { ArrowDownIcon, MessageSquarePlusIcon, XIcon } from "lucide-react";
import { useState } from "react";
import useScrollToBottom from "../../hooks/useScrollToBottom";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";
import { formatMessageDateLabel } from "../../lib/utils";
import { useChatStore } from "../../store/useChatStore";
import { MessageBubble } from "./MessageBubble";
import { NoConversationPlaceholder } from "./NoConversationPlaceholder";

function MessageListSkeleton() {
  return (
    <div className="flex flex-1 flex-col justify-end gap-3 px-3 py-4 sm:px-5">
      <div className="flex justify-start">
        <div className="h-10 w-48 animate-pulse rounded-2xl rounded-bl-xs bg-surface/80" />
      </div>
      <div className="flex justify-end">
        <div className="h-12 w-56 animate-pulse rounded-2xl rounded-br-xs bg-accent/25" />
      </div>
      <div className="flex justify-start">
        <div className="h-16 w-64 animate-pulse rounded-2xl rounded-bl-xs bg-surface/80" />
      </div>
      <div className="flex justify-end">
        <div className="h-10 w-40 animate-pulse rounded-2xl rounded-br-xs bg-accent/25" />
      </div>
    </div>
  );
}

export function MessageList() {
  const { activeConversation, activeConversationId } =
    useSelectedConversation();
  const isMessagesLoading = useChatStore((state) => state.isMessagesLoading);

  const [scrolledUpForId, setScrolledUpForId] = useState(null);
  const [previewImageUrl, setPreviewImageUrl] = useState(null);

  const showScrollDown = Boolean(
    activeConversationId && scrolledUpForId === activeConversationId,
  );

  const lastMessageId = activeConversation?.messages.at(-1)?.id;
  const messagesScrollRef = useScrollToBottom(
    activeConversationId,
    lastMessageId,
  );

  const handleScroll = (e) => {
    const el = e.currentTarget;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setScrolledUpForId(distanceFromBottom > 220 ? activeConversationId : null);
  };

  const scrollToBottom = () => {
    const el = messagesScrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  };

  if (!activeConversation) {
    return (
      <div className="relative flex flex-1 flex-col overflow-hidden">
        <NoConversationPlaceholder />
      </div>
    );
  }

  const messages = activeConversation.messages;

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#F7F7F5]/65 dark:bg-background">
      {/* Clean theme-adaptive architectural grid & subtle radial accent wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        {/* Soft ambient accent tint in opposite corners */}
        <div
          className="absolute -right-24 -top-24 size-[480px] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--accent) 12%, transparent) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -left-24 size-[420px] rounded-full opacity-50 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, color-mix(in oklab, var(--accent) 9%, transparent) 0%, transparent 70%)",
          }}
        />

        {/* Crisp 48px architectural grid with soft radial fade */}
        <div
          className="absolute inset-0 text-foreground/[0.04] dark:text-foreground/[0.055]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 50%, #000 35%, transparent 100%)",
          }}
        />

        {/* Mobile portrait blueprint & messaging line-art */}
        <svg
          viewBox="0 0 400 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full text-foreground/[0.07] dark:text-foreground/[0.085] md:hidden"
        >
          {/* Diagonal hairlines */}
          <line x1="0" y1="680" x2="260" y2="420" stroke="currentColor" strokeWidth="0.9" />
          <line x1="140" y1="340" x2="400" y2="80" stroke="currentColor" strokeWidth="0.9" />

          {/* Concentric orbital rings centered for portrait */}
          <circle
            cx="200"
            cy="380"
            r="145"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <circle cx="200" cy="380" r="82" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 5" />

          {/* Top-left: speech-bubble arc */}
          <g className="text-accent/35 dark:text-accent/30">
            <path
              d="M96 128 A26 26 0 1 0 58 164 L49 173 L68 170 A26 26 0 0 0 96 158"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="97" cy="143" r="2.8" fill="currentColor" />
          </g>

          {/* Top-right: paper plane with trail */}
          <g className="text-accent/35 dark:text-accent/30">
            <path
              d="M298 164 L344 142 L322 186 L312 172 Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path d="M344 142 L312 172" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <path
              d="M248 202 L290 176"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeDasharray="3 5"
              strokeLinecap="round"
            />
          </g>

          {/* Bottom-left: four-point star */}
          <path
            d="M78 558 C 78 574, 90 586, 106 586 C 90 586, 78 598, 78 614 C 78 598, 66 586, 50 586 C 66 586, 78 574, 78 558 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
            className="text-accent/30"
          />

          {/* Bottom-right: concentric node & diamond */}
          <circle cx="318" cy="596" r="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="318" cy="596" r="7" stroke="currentColor" strokeWidth="1" />
          <path
            d="M236 626 L246 616 L256 626 L246 636 Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
            className="text-accent/30"
          />
        </svg>

        {/* Desktop geometric architectural blueprint & messaging line-art */}
        <svg
          viewBox="0 0 1200 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full text-foreground/[0.065] dark:text-foreground/[0.08] md:block"
        >
          {/* Diagonal architectural hairlines */}
          <line
            x1="0"
            y1="760"
            x2="520"
            y2="240"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <line
            x1="680"
            y1="520"
            x2="1200"
            y2="0"
            stroke="currentColor"
            strokeWidth="0.9"
          />

          {/* Concentric orbital rings */}
          <circle
            cx="600"
            cy="380"
            r="260"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 6"
          />
          <circle cx="600" cy="380" r="380" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="600" cy="380" r="140" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 6" />

          {/* Cardinal crosshair ticks on outer ring */}
          <line x1="600" y1="0" x2="600" y2="48" stroke="currentColor" strokeWidth="1" />
          <line x1="600" y1="712" x2="600" y2="760" stroke="currentColor" strokeWidth="1" />
          <line x1="180" y1="380" x2="236" y2="380" stroke="currentColor" strokeWidth="1" />
          <line x1="964" y1="380" x2="1020" y2="380" stroke="currentColor" strokeWidth="1" />

          {/* Upper-left: minimalist speech-bubble arc */}
          <g className="text-accent/35 dark:text-accent/30">
            <path
              d="M278 168 A34 34 0 1 0 228 214 L217 225 L241 221 A34 34 0 0 0 278 208"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="280" cy="188" r="3.2" fill="currentColor" />
          </g>

          {/* Upper-right: paper plane gliding along diagonal */}
          <g className="text-accent/35 dark:text-accent/30">
            <path
              d="M910 210 L968 184 L940 238 L928 220 Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path
              d="M968 184 L928 220"
              stroke="currentColor"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M845 258 L898 224"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </g>

          {/* Lower-left: four-point star & orbital node */}
          <path
            d="M250 510 C 250 530, 266 546, 286 546 C 266 546, 250 562, 250 582 C 250 562, 234 546, 214 546 C 234 546, 250 530, 250 510 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
            className="text-accent/30"
          />
          <circle cx="342" cy="598" r="14" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" />
          <circle cx="342" cy="598" r="4" stroke="currentColor" strokeWidth="1" />

          {/* Lower-right: concentric node & diamond */}
          <circle cx="945" cy="545" r="28" stroke="currentColor" strokeWidth="1" strokeDasharray="2 5" />
          <circle cx="945" cy="545" r="9" stroke="currentColor" strokeWidth="1" />
          <path
            d="M845 588 L858 575 L871 588 L858 601 Z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
            className="text-accent/30"
          />
        </svg>
      </div>
      {isMessagesLoading && messages.length === 0 ? (
        <MessageListSkeleton />
      ) : messages.length === 0 ? (
        <div className="animate-fade-up flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
          <Avatar className="mb-3 size-16 ring-2 ring-accent/20">
            <Avatar.Image
              alt={activeConversation.peer.name}
              src={activeConversation.peer.avatarUrl}
            />
            <Avatar.Fallback className="text-base font-semibold">
              {activeConversation.peer.initials}
            </Avatar.Fallback>
          </Avatar>
          <p className="text-base font-semibold tracking-tight text-foreground">
            {activeConversation.peer.name}
          </p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">
            No messages yet. Say hello or share a photo or video below to start
            the conversation!
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-surface/70 px-3 py-1 text-[11px] font-medium text-muted">
            <MessageSquarePlusIcon className="size-3.5 text-accent" />
            End-to-end synced thread
          </div>
        </div>
      ) : (
        <div
          ref={messagesScrollRef}
          onScroll={handleScroll}
          className="cyvion-scroll flex flex-1 flex-col overflow-y-auto overscroll-contain px-3 py-4 sm:px-5"
        >
          {messages.map((message, index) => {
            const prevMessage = index > 0 ? messages[index - 1] : null;
            const nextMessage =
              index < messages.length - 1 ? messages[index + 1] : null;

            const currentDateLabel = formatMessageDateLabel(message.createdAt);
            const prevDateLabel = prevMessage
              ? formatMessageDateLabel(prevMessage.createdAt)
              : null;
            const showDateDivider =
              currentDateLabel && currentDateLabel !== prevDateLabel;

            const isGroupedWithPrev =
              Boolean(prevMessage) &&
              !showDateDivider &&
              prevMessage.role === message.role;

            const nextDateLabel = nextMessage
              ? formatMessageDateLabel(nextMessage.createdAt)
              : null;
            const isGroupedWithNext =
              Boolean(nextMessage) &&
              nextDateLabel === currentDateLabel &&
              nextMessage.role === message.role;

            return (
              <div key={message.id} className="flex flex-col">
                {showDateDivider ? (
                  <div className="my-3 flex items-center justify-center first:mt-0">
                    <span className="rounded-full border border-border/60 bg-surface/85 px-3 py-0.5 text-[11px] font-medium text-muted shadow-2xs backdrop-blur-md">
                      {currentDateLabel}
                    </span>
                  </div>
                ) : null}

                <MessageBubble
                  message={message}
                  isGroupedWithPrev={isGroupedWithPrev}
                  isGroupedWithNext={isGroupedWithNext}
                  onImageClick={setPreviewImageUrl}
                />
              </div>
            );
          })}
        </div>
      )}

      {showScrollDown ? (
        <Button
          size="sm"
          variant="secondary"
          isIconOnly
          aria-label="Scroll to latest messages"
          onPress={scrollToBottom}
          className="animate-fade-up absolute bottom-3 right-4 z-20 size-9 rounded-full border border-border bg-background/90 shadow-lg backdrop-blur-md hover:bg-surface"
        >
          <ArrowDownIcon className="size-4" />
        </Button>
      ) : null}

      {previewImageUrl ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setPreviewImageUrl(null)}
        >
          <Button
            variant="secondary"
            size="sm"
            isIconOnly
            aria-label="Close image preview"
            className="absolute right-4 top-4 rounded-full bg-white/15 text-white hover:bg-white/25"
            onPress={() => setPreviewImageUrl(null)}
          >
            <XIcon className="size-5" />
          </Button>
          <img
            src={previewImageUrl}
            alt=""
            className="max-h-[88dvh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}
