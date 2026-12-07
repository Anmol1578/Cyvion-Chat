import { Button } from "@heroui/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/theme";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-border bg-surface/80 p-0.5 shadow-xs backdrop-blur-md"
      role="group"
      aria-label="Color mode"
    >
      <Button
        size="sm"
        variant={theme === "light" ? "primary" : "ghost"}
        isIconOnly
        aria-label="Light mode"
        aria-pressed={theme === "light"}
        className="size-7 rounded-full"
        onPress={() => setTheme("light")}
      >
        <Sun className="size-3.5" />
      </Button>
      <Button
        size="sm"
        variant={theme === "dark" ? "primary" : "ghost"}
        isIconOnly
        aria-label="Dark mode"
        aria-pressed={theme === "dark"}
        className="size-7 rounded-full"
        onPress={() => setTheme("dark")}
      >
        <Moon className="size-3.5" />
      </Button>
    </div>
  );
}
