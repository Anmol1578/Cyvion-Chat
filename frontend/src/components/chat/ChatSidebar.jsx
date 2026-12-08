import {
  getInitials,
  useSelectedConversation,
} from "../../hooks/useSelectedConversation";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import { APP_NAME, AppLogo } from "../AppLogo";
import { ThemePresetPicker } from "../ThemePresetPicker";
import { ThemeToggle } from "../ThemeToggle";
import { UserButton } from "@clerk/react";

import { Avatar, Button, SearchField, Tabs } from "@heroui/react";
import {
  MessageSquareIcon,
  SearchXIcon,
  UsersIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";
import { useState } from "react";
import { AvatarWithOnlineIndicator } from "./AvatarWithOnlineIndicator";
import { ConversationRow } from "./ConversationRow";

function mapUserForList(user, onlineUsers) {
  return {
    conversationId: user._id,
    id: user._id,
    name: user.fullName,
    email: user.email,
    avatarUrl: user.profilePic,
    initials: getInitials(user.fullName),
    isOnline: onlineUsers.includes(user._id),
    peer: {
      name: user.fullName,
      avatarUrl: user.profilePic,
      initials: getInitials(user.fullName),
      isOnline: onlineUsers.includes(user._id),
    },
  };
}

function SidebarSkeleton() {
  return (
    <div className="space-y-1.5 p-1">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div
          key={idx}
          className="flex items-center gap-3 rounded-xl border border-border/60 bg-background/70 px-3 py-2.5"
        >
          <div className="size-10 shrink-0 animate-pulse rounded-full bg-surface" />
          <div className="flex-1 space-y-2">
            <div className="h-3.5 w-2/3 animate-pulse rounded-md bg-surface" />
            <div className="h-2.5 w-1/3 animate-pulse rounded-md bg-surface/80" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SidebarThemeArtwork() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-2 z-0 overflow-hidden select-none lg:bottom-10"
    >
      <svg
        viewBox="0 0 340 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full text-foreground/[0.065] dark:text-foreground/[0.075]"
      >
        {/* Flowing continuous contour waves */}
        <path
          d="M-20 185 C 55 135, 115 215, 185 165 C 245 122, 295 155, 360 120"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M-20 205 C 65 160, 125 230, 195 182 C 255 142, 305 172, 360 142"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-20 225 C 75 185, 135 242, 205 200 C 265 165, 315 190, 360 165"
          stroke="currentColor"
          strokeWidth="0.9"
        />

        {/* Minimalist paper-plane & trail line drawing */}
        <g className="text-accent/35 dark:text-accent/30">
          <path
            d="M214 68 L272 44 L244 98 L233 78 Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M272 44 L233 78"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M110 124 C 145 118, 178 102, 206 82"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
        </g>

        {/* Botanical / geometric accent arcs */}
        <circle
          cx="78"
          cy="112"
          r="26"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="2 4"
        />
        <circle cx="78" cy="112" r="10" stroke="currentColor" strokeWidth="1" />
        <path
          d="M168 38 C 168 56, 184 72, 202 72 C 184 72, 168 88, 168 106 C 168 88, 152 72, 134 72 C 152 72, 168 56, 168 38 Z"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinejoin="round"
          className="text-accent/25"
        />
      </svg>
    </div>
  );
}

function ChatSidebar() {
  const conversations = useChatStore((state) => state.conversations);
  const users = useChatStore((state) => state.users);
  const unreadCounts = useChatStore((state) => state.unreadCounts);
  const isConversationsLoading = useChatStore(
    (state) => state.isConversationsLoading,
  );
  const isUsersLoading = useChatStore((state) => state.isUsersLoading);

  const searchQuery = useChatStore((state) => state.searchQuery);
  const setSearchQuery = useChatStore((state) => state.setSearchQuery);

  const sidebarTab = useChatStore((state) => state.sidebarTab);
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);

  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const setSoundEnabled = useChatStore((state) => state.setSoundEnabled);

  const setActiveConversationId = useChatStore(
    (state) => state.setActiveConversationId,
  );

  const onlineUsers = useAuthStore((state) => state.onlineUsers);
  const authUser = useAuthStore((state) => state.authUser);

  const { activeConversationId, isLargeScreen } = useSelectedConversation();
  const [chatFilter, setChatFilter] = useState("all");

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  const conversationUsers = conversations.map((user) =>
    mapUserForList(user, onlineUsers),
  );
  const allUsers = users.map((user) => mapUserForList(user, onlineUsers));

  const onlinePeers = allUsers.filter(
    (u) => u.id !== authUser?._id && u.isOnline,
  );

  const filteredConversations = conversationUsers.filter((conversation) => {
    const matchesSearch = normalizedSearchQuery
      ? conversation.peer.name.toLowerCase().includes(normalizedSearchQuery)
      : true;
    if (!matchesSearch) return false;
    if (chatFilter === "online") return conversation.isOnline;
    if (chatFilter === "unread") return (unreadCounts[conversation.id] || 0) > 0;
    return true;
  });

  const filteredUsers = normalizedSearchQuery
    ? allUsers.filter((user) =>
        user.name.toLowerCase().includes(normalizedSearchQuery),
      )
    : allUsers;

  return (
    <aside
      className={`relative w-full shrink-0 flex-col overflow-hidden border-r border-border bg-[#F7F7F5] dark:bg-zinc-900/75 lg:w-80 xl:w-88 ${
        !isLargeScreen && activeConversationId ? "hidden lg:flex" : "flex"
      }`}
    >
      {/* Theme-adaptive background line art */}
      <SidebarThemeArtwork />

      {/* Mobile / Tablet header (hidden on lg where ChatNavRail is shown) */}
      <div className="relative z-10 shrink-0 border-b border-border bg-background/85 px-3 py-2.5 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <AppLogo size={28} className="shrink-0 rounded-lg" alt="" />
            <div className="min-w-0">
              <p className="truncate text-sm font-bold tracking-tight leading-tight">
                {APP_NAME}
              </p>
              <p className="flex items-center gap-1 text-[10.5px] font-medium text-muted">
                <span className="inline-block size-1.5 rounded-full bg-emerald-500" />
                {onlinePeers.length} online
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1">
            <ThemePresetPicker />
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              isIconOnly
              aria-label={isSoundEnabled ? "Mute sounds" : "Enable sounds"}
              className="rounded-xl"
              onPress={() => setSoundEnabled(!isSoundEnabled)}
            >
              {isSoundEnabled ? (
                <Volume2Icon className="size-4" />
              ) : (
                <VolumeXIcon className="size-4 text-muted" />
              )}
            </Button>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "size-8 ring-1 ring-border",
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Desktop section title */}
      <div className="relative z-10 hidden shrink-0 items-center justify-between px-4 pt-4 pb-1 lg:flex">
        <div>
          <h1 className="text-[19px] font-bold tracking-tight">
            {sidebarTab === "chats" ? "Messages" : "People"}
          </h1>
          <p className="text-xs text-muted">
            {sidebarTab === "chats"
              ? `${conversationUsers.length} conversations`
              : `${allUsers.length} contacts`}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          {onlinePeers.length} online
        </span>
      </div>

      <Tabs
        selectedKey={sidebarTab}
        onSelectionChange={(key) => setSidebarTab(String(key))}
        variant="secondary"
        className="relative z-10 flex flex-1 flex-col overflow-hidden"
      >
        <div className="shrink-0 px-3.5 pt-2.5 pb-2">
          <SearchField
            fullWidth
            variant="secondary"
            className="w-full"
            value={searchQuery}
            onChange={setSearchQuery}
            aria-label="Search conversations and users"
          >
            <SearchField.Group className="rounded-xl border border-border/90 bg-background shadow-2xs">
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search people or chats…" />
              {searchQuery ? <SearchField.ClearButton /> : null}
            </SearchField.Group>
          </SearchField>

          {/* Filter pills on Chats tab */}
          {sidebarTab === "chats" ? (
            <div className="mt-2.5 flex items-center gap-1.5">
              {[
                { id: "all", label: "All" },
                { id: "online", label: "Online" },
                { id: "unread", label: "Unread" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setChatFilter(item.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                    chatFilter === item.id
                      ? "bg-foreground text-background shadow-2xs"
                      : "bg-background/70 text-muted hover:bg-background hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Quick Online Now Strip */}
        {sidebarTab === "chats" &&
        !normalizedSearchQuery &&
        onlinePeers.length > 0 ? (
          <div className="shrink-0 border-y border-border/70 bg-background/45 px-3.5 py-2.5">
            <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-muted">
              Active now
            </p>
            <div className="cyvion-scroll flex items-center gap-2.5 overflow-x-auto pb-0.5">
              {onlinePeers.map((peer) => (
                <button
                  key={peer.id}
                  type="button"
                  onClick={() => setActiveConversationId(peer.id)}
                  title={peer.name}
                  className="group flex shrink-0 flex-col items-center gap-1"
                >
                  <AvatarWithOnlineIndicator isOnline>
                    <Avatar className="size-10 ring-2 ring-background transition-transform group-hover:scale-105">
                      <Avatar.Image alt={peer.name} src={peer.avatarUrl} />
                      <Avatar.Fallback className="text-xs font-semibold">
                        {peer.initials}
                      </Avatar.Fallback>
                    </Avatar>
                  </AvatarWithOnlineIndicator>
                  <span className="max-w-12 truncate text-[10.5px] font-medium text-muted group-hover:text-foreground">
                    {peer.name.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Mobile/Tablet Tabs (hidden on lg where ChatNavRail handles switching) */}
        <Tabs.ListContainer className="shrink-0 border-b border-border/70 px-3.5 pb-2.5 lg:hidden">
          <Tabs.List className="w-full gap-1 rounded-xl bg-background/70 p-0.5">
            <Tabs.Tab
              id="chats"
              className="flex-1 justify-center gap-1.5 rounded-lg text-xs font-medium"
            >
              <MessageSquareIcon className="size-3.5 opacity-80" aria-hidden />
              <span>Chats</span>
            </Tabs.Tab>
            <Tabs.Tab
              id="users"
              className="flex-1 justify-center gap-1.5 rounded-lg text-xs font-medium"
            >
              <UsersIcon className="size-3.5 opacity-80" aria-hidden />
              <span>People</span>
            </Tabs.Tab>
          </Tabs.List>
        </Tabs.ListContainer>

        <Tabs.Panel
          id="chats"
          className="cyvion-scroll flex-1 overflow-x-hidden overflow-y-auto px-3 py-2.5 outline-none"
        >
          {isConversationsLoading && conversationUsers.length === 0 ? (
            <SidebarSkeleton />
          ) : filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/60 px-4 py-8 text-center">
              {normalizedSearchQuery || chatFilter !== "all" ? (
                <>
                  <SearchXIcon className="mb-2 size-7 text-muted/60" />
                  <p className="text-sm font-medium text-foreground">
                    No matching chats
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {normalizedSearchQuery
                      ? `No conversations match “${searchQuery.trim()}”.`
                      : `No ${chatFilter} conversations right now.`}
                  </p>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="mt-3 rounded-xl"
                    onPress={() => {
                      setSearchQuery("");
                      setChatFilter("all");
                    }}
                  >
                    Reset filters
                  </Button>
                </>
              ) : (
                <>
                  <MessageSquareIcon className="mb-2 size-7 text-muted/60" />
                  <p className="text-sm font-medium text-foreground">
                    No conversations yet
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Start a new chat by picking someone from People.
                  </p>
                  <Button
                    size="sm"
                    variant="primary"
                    className="mt-3 rounded-xl"
                    onPress={() => setSidebarTab("users")}
                  >
                    Browse People
                  </Button>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-1.5">
              {filteredConversations.map((conversation) => (
                <ConversationRow
                  key={conversation.id}
                  user={conversation}
                  selected={conversation.id === activeConversationId}
                  unreadCount={unreadCounts[conversation.id] || 0}
                  onSelect={() => setActiveConversationId(conversation.id)}
                />
              ))}
            </div>
          )}
        </Tabs.Panel>

        <Tabs.Panel
          id="users"
          className="cyvion-scroll flex-1 overflow-x-hidden overflow-y-auto px-3 py-2.5 outline-none"
        >
          {isUsersLoading && allUsers.length === 0 ? (
            <SidebarSkeleton />
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background/60 px-4 py-8 text-center">
              <SearchXIcon className="mb-2 size-7 text-muted/60" />
              <p className="text-sm font-medium text-foreground">
                No people found
              </p>
              <p className="mt-1 text-xs text-muted">
                {normalizedSearchQuery
                  ? `No users match “${searchQuery.trim()}”.`
                  : "No other users have joined yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              {filteredUsers.map((user) => (
                <ConversationRow
                  key={user.conversationId}
                  user={user}
                  selected={user.conversationId === activeConversationId}
                  unreadCount={unreadCounts[user.conversationId] || 0}
                  onSelect={() => setActiveConversationId(user.conversationId)}
                />
              ))}
            </div>
          )}
        </Tabs.Panel>
      </Tabs>

      {/* Bottom signed-in status bar */}
      {authUser ? (
        <div className="relative z-10 hidden shrink-0 items-center justify-between border-t border-border bg-background/75 px-3.5 py-2.5 backdrop-blur-xs lg:flex">
          <div className="flex min-w-0 items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
            <p className="truncate text-xs font-medium text-foreground">
              {authUser.fullName}
            </p>
          </div>
          <span className="text-[10.5px] font-medium text-muted">
            Available
          </span>
        </div>
      ) : null}
    </aside>
  );
}
export default ChatSidebar;
