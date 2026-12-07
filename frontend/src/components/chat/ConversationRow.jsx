import { Avatar } from "@heroui/react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";

export function ConversationRow({ user, selected, unreadCount = 0, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
        selected
          ? "border-accent/40 bg-background text-foreground shadow-xs ring-1 ring-accent/20"
          : "border-border/70 bg-background/80 hover:border-border hover:bg-background"
      }`}
    >
      <AvatarWithOnlineIndicator isOnline={Boolean(user.isOnline)}>
        <Avatar className="size-10 shrink-0 ring-1 ring-border/70">
          <Avatar.Image alt={user.name} src={user.avatarUrl} />
          <Avatar.Fallback className="text-xs font-semibold">
            {user.initials}
          </Avatar.Fallback>
        </Avatar>
      </AvatarWithOnlineIndicator>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p
            className={`truncate text-sm leading-tight ${
              selected || unreadCount > 0 ? "font-semibold" : "font-medium"
            }`}
          >
            {user.name}
          </p>
          {unreadCount > 0 ? (
            <span className="flex h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-full bg-accent px-1.5 text-[10px] font-semibold tabular-nums text-accent-foreground">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-xs text-muted">
          {user.isOnline ? (
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              Active now
            </span>
          ) : (
            user.email || "Offline"
          )}
        </p>
      </div>
    </button>
  );
}
