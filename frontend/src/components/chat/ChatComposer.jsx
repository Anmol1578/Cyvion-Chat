import { Button, TextArea } from "@heroui/react";
import { ImageIcon, LoaderIcon, SendHorizontalIcon } from "lucide-react";
import { useEffect, useRef } from "react";
import useKeyboardSound from "../../hooks/useKeyboardSound";
import { useAuthStore } from "../../store/useAuthStore";
import { useChatStore } from "../../store/useChatStore";
import { useSelectedConversation } from "../../hooks/useSelectedConversation";

export function ChatComposer() {
  const composerText = useChatStore((state) => state.composerText);
  const isSoundEnabled = useChatStore((state) => state.isSoundEnabled);
  const sendMediaMessage = useChatStore((state) => state.sendMediaMessage);
  const isSendingMedia = useChatStore((state) => state.isSendingMedia);
  const isSendingText = useChatStore((state) => state.isSendingText);
  const sendTextMessage = useChatStore((state) => state.sendTextMessage);
  const setComposerText = useChatStore((state) => state.setComposerText);
  const socket = useAuthStore((state) => state.socket);

  const { activeConversationId } = useSelectedConversation();
  const { playRandomKeyStrokeSound } = useKeyboardSound();

  const mediaInputRef = useRef(null);
  const textareaRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const playSoundIfEnabled = () => {
    if (isSoundEnabled) playRandomKeyStrokeSound();
  };

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }, [composerText]);

  useEffect(() => {
    return () => {
      clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  const handleSend = async () => {
    const didSendMessage = await sendTextMessage(activeConversationId);

    clearTimeout(typingTimeoutRef.current);

    if (socket && activeConversationId) {
      socket.emit("stopTyping", {
        receiverId: activeConversationId,
      });
    }

    if (didSendMessage) playSoundIfEnabled();
  };

  const handleComposerTextChange = (event) => {
    const value = event.target.value;

    setComposerText(value);
    playSoundIfEnabled();

    if (!socket || !activeConversationId) return;

    socket.emit("typing", {
      receiverId: activeConversationId,
    });

    clearTimeout(typingTimeoutRef.current);

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", {
        receiverId: activeConversationId,
      });
    }, 500);
  };

  const handleMediaPick = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const didSendMessage = await sendMediaMessage({
      conversationId: activeConversationId,
      file,
    });

    if (didSendMessage) playSoundIfEnabled();
  };

  const canSend = Boolean(composerText.trim()) && !isSendingText;

  return (
    <footer className="shrink-0 border-t border-border bg-background px-2.5 pt-2 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:px-4 sm:py-2.5">
      {isSendingMedia ? (
        <div className="mb-2 flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-medium text-muted">
          <LoaderIcon
            className="size-3.5 shrink-0 animate-spin text-accent"
            strokeWidth={2}
            aria-hidden
          />
          <span className="truncate">Uploading media…</span>
        </div>
      ) : null}

      <div className="flex w-full items-end gap-2 rounded-xl border border-border bg-surface/60 p-1.5 focus-within:border-accent/60">
        <input
          ref={mediaInputRef}
          type="file"
          accept="image/*,video/*"
          className="sr-only"
          disabled={isSendingMedia}
          tabIndex={-1}
          aria-hidden
          onChange={handleMediaPick}
        />

        <Button
          variant="ghost"
          size="sm"
          isIconOnly
          isDisabled={isSendingMedia}
          aria-label="Attach image or video"
          className="size-8.5 shrink-0 touch-manipulation rounded-lg text-muted hover:bg-background hover:text-foreground"
          onPress={() => mediaInputRef.current?.click()}
        >
          <ImageIcon className="size-4.5" strokeWidth={2} />
        </Button>

        <TextArea
          ref={textareaRef}
          fullWidth
          variant="secondary"
          placeholder="Write a message…"
          rows={1}
          value={composerText}
          onChange={handleComposerTextChange}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSend();
            }
          }}
          className="cyvion-scroll max-h-30 min-h-8.5 flex-1 resize-none border-0 bg-transparent px-1.5 py-1 text-[15px] shadow-none outline-none focus:ring-0 sm:text-sm"
        />

        <Button
          variant="primary"
          size="sm"
          isIconOnly
          isDisabled={!canSend}
          aria-label="Send message"
          className="size-8.5 shrink-0 rounded-lg"
          onPress={handleSend}
        >
          {isSendingText ? (
            <LoaderIcon className="size-4 animate-spin" />
          ) : (
            <SendHorizontalIcon className="size-4" />
          )}
        </Button>
      </div>
    </footer>
  );
}
