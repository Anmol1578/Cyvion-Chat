import { Avatar, Button } from "@heroui/react";
import { ChevronLeftIcon, XIcon } from "lucide-react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";
import { useChatStore } from "../../store/useChatStore";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

export function ChatHeader() {
  const isTyping = useChatStore((state) => state.isTyping);
  const setActiveConversationId = useChatStore(
    (state) => state.setActiveConversationId,
  );

  const { activeConversation, isLargeScreen } = useSelectedConversation();

  if (!activeConversation) return null;

  return (
    <header className="sticky top-0 z-10 flex shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-background/80 px-3 py-2.5 backdrop-blur-xl sm:px-5">
      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
        {!isLargeScreen ? (
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            aria-label="Back to conversations"
            className="shrink-0 rounded-xl"
            onPress={() => setActiveConversationId(null)}
          >
            <ChevronLeftIcon className="size-5" strokeWidth={2.25} />
          </Button>
        ) : null}

        <AvatarWithOnlineIndicator
          isOnline={Boolean(activeConversation.peer.isOnline)}
        >
          <Avatar className="size-10 shrink-0 ring-1 ring-border/70">
            <Avatar.Image
              alt={activeConversation.peer.name}
              src={activeConversation.peer.avatarUrl}
            />
            <Avatar.Fallback className="text-xs font-semibold">
              {activeConversation.peer.initials}
            </Avatar.Fallback>
          </Avatar>
        </AvatarWithOnlineIndicator>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold tracking-tight leading-tight">
            {activeConversation.peer.name}
          </p>
          <p className="truncate text-xs text-muted">
            {isTyping ? (
              <span className="font-medium text-accent">Typing…</span>
            ) : activeConversation.peer.isOnline ? (
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                Online
              </span>
            ) : (
              activeConversation.peer.subtitle || "Offline"
            )}
          </p>
        </div>
      </div>

      <Button
        variant="ghost"
        size="sm"
        isIconOnly
        className="hidden shrink-0 rounded-xl text-muted transition-colors hover:bg-surface hover:text-foreground lg:inline-flex"
        aria-label="Close chat"
        onPress={() => setActiveConversationId(null)}
      >
        <XIcon className="size-4.5" strokeWidth={2} aria-hidden />
      </Button>
    </header>
  );
}
