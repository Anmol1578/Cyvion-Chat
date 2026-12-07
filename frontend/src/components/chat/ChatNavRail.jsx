import { UserButton } from "@clerk/react";
import { Button } from "@heroui/react";
import {
  MessageSquareIcon,
  MoonIcon,
  SunIcon,
  UsersIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";
import { useTheme } from "../../context/theme";
import { useChatStore } from "../../store/useChatStore";
import { AppLogo } from "../AppLogo";
import { ThemePresetPicker } from "../ThemePresetPicker";

export function ChatNavRail() {
  const sidebarTab = useChatStore((state) => state.sidebarTab);
  const setSidebarTab = useChatStore((state) => state.setSidebarTab);
  const unreadCounts = useChatStore((state) => state.unreadCounts);
  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const setSoundEnabled = useChatStore((state) => state.setSoundEnabled);
  const { theme, setTheme } = useTheme();

  const totalUnread = Object.values(unreadCounts).reduce(
    (sum, count) => sum + count,
    0,
  );

  return (
    <nav
      aria-label="Workspace navigation"
      className="hidden w-16 shrink-0 flex-col items-center justify-between border-r border-border bg-[#F2F2EF] py-3.5 dark:bg-zinc-950 lg:flex"
    >
      <div className="flex flex-col items-center gap-4">
        <AppLogo size={32} className="rounded-lg" />

        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSidebarTab("chats")}
            aria-label="Chats"
            aria-pressed={sidebarTab === "chats"}
            title="Chats"
            className={`relative flex size-10 items-center justify-center rounded-xl transition-colors ${
              sidebarTab === "chats"
                ? "bg-accent text-accent-foreground"
                : "text-muted hover:bg-background hover:text-foreground"
            }`}
          >
            <MessageSquareIcon className="size-4.5" />
            {totalUnread > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-semibold text-white ring-2 ring-background">
                {totalUnread > 9 ? "9+" : totalUnread}
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setSidebarTab("users")}
            aria-label="People"
            aria-pressed={sidebarTab === "users"}
            title="People"
            className={`flex size-10 items-center justify-center rounded-xl transition-colors ${
              sidebarTab === "users"
                ? "bg-accent text-accent-foreground"
                : "text-muted hover:bg-background hover:text-foreground"
            }`}
          >
            <UsersIcon className="size-4.5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <ThemePresetPicker />

        <Button
          variant="ghost"
          size="sm"
          isIconOnly
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
          className="rounded-xl text-muted hover:bg-background hover:text-foreground"
          onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <SunIcon className="size-4.5" />
          ) : (
            <MoonIcon className="size-4.5" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          isIconOnly
          aria-label={isSoundEnabled ? "Mute sounds" : "Enable sounds"}
          aria-pressed={isSoundEnabled}
          title={isSoundEnabled ? "Sounds on" : "Sounds off"}
          className="rounded-xl text-muted hover:bg-background hover:text-foreground"
          onPress={() => setSoundEnabled(!isSoundEnabled)}
        >
          {isSoundEnabled ? (
            <Volume2Icon className="size-4.5" />
          ) : (
            <VolumeXIcon className="size-4.5" />
          )}
        </Button>

        <div className="mt-1 border-t border-border pt-2.5">
          <UserButton
            appearance={{
              elements: {
                avatarBox: "size-8 ring-1 ring-border",
              },
            }}
          />
        </div>
      </div>
    </nav>
  );
}
