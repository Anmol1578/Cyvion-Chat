import { Button, Modal, useOverlayState } from "@heroui/react";
import { Check, Palette } from "lucide-react";
import { applyThemePresetToDocument, useTheme } from "../context/theme";
import { HERO_UI_THEME_PRESETS } from "../data/herouiThemePresets";

export function ThemePresetPicker() {
  const modal = useOverlayState();
  const { themePreset, setThemePreset } = useTheme();

  const handleSelect = (id) => {
    applyThemePresetToDocument(id);
    setThemePreset(id);
    modal.close();
  };

  return (
    <Modal.Root state={modal}>
      <Modal.Trigger>
        <Button
          variant="ghost"
          size="sm"
          isIconOnly
          aria-label="Accent theme"
          className="rounded-xl text-foreground/80 transition-colors hover:bg-surface hover:text-foreground"
        >
          <Palette className="size-4.5" />
        </Button>
      </Modal.Trigger>

      <Modal.Backdrop variant="blur">
        <Modal.Container size="md" scroll="inside" placement="center">
          <Modal.Dialog className="max-h-[85dvh] rounded-3xl border border-border bg-background/95 text-foreground shadow-2xl backdrop-blur-2xl">
            <Modal.Header className="flex flex-row items-center justify-between gap-3 border-b border-border pb-3.5">
              <div>
                <Modal.Heading className="text-base font-semibold tracking-tight text-foreground">
                  Accent theme
                </Modal.Heading>
                <p className="mt-0.5 text-xs text-muted">
                  Personalize buttons, active bubbles, and focus rings
                </p>
              </div>
              <Modal.CloseTrigger />
            </Modal.Header>

            <Modal.Body className="isolate pt-4">
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {HERO_UI_THEME_PRESETS.map((p) => {
                  const selected = themePreset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSelect(p.id)}
                      className={[
                        "group relative flex flex-col items-center gap-2 rounded-2xl p-2.5 text-center transition-all duration-200",
                        selected
                          ? "bg-accent-soft/80 ring-2 ring-accent ring-offset-2 ring-offset-background"
                          : "hover:bg-surface/90",
                      ].join(" ")}
                      aria-pressed={selected}
                    >
                      <span className="relative">
                        <span
                          className="block size-12 shrink-0 rounded-full shadow-md ring-1 ring-black/10 transition-transform duration-200 group-hover:scale-105 dark:ring-white/15 sm:size-13"
                          style={{ background: p.swatch }}
                        />

                        {selected ? (
                          <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-md">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={[
                          "text-[11px] font-medium leading-tight",
                          selected ? "text-foreground font-semibold" : "text-muted",
                        ].join(" ")}
                      >
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal.Root>
  );
}
