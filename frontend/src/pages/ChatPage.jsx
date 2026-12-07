import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { useSelectedConversation } from "../hooks/useSelectedConversation";
import { useEffect } from "react";
import { ChatNavRail } from "../components/chat/ChatNavRail";
import ChatSidebar from "../components/chat/ChatSidebar";
import { ChatHeader } from "../components/chat/ChatHeader";
import { MessageList } from "../components/chat/MessageList";
import { ChatComposer } from "../components/chat/ChatComposer";

function ChatPage() {
  const socket = useAuthStore((state) => state.socket);
  const getConversations = useChatStore((state) => state.getConversations);
  const getMessages = useChatStore((state) => state.getMessages);
  const getUsers = useChatStore((state) => state.getUsers);
  const subscribeToMessages = useChatStore(
    (state) => state.subscribeToMessages,
  );
  const unsubscribeFromMessages = useChatStore(
    (state) => state.unsubscribeFromMessages,
  );
  const subscribeToTyping = useChatStore((state) => state.subscribeToTyping);
  const unsubscribeFromTyping = useChatStore(
    (state) => state.unsubscribeFromTyping,
  );

  const { activeConversation, activeConversationId, isLargeScreen } =
    useSelectedConversation();

  useEffect(() => {
    getUsers();
    getConversations();
  }, [getConversations, getUsers]);

  useEffect(() => {
    if (!socket) return;
    subscribeToMessages();
    return () => unsubscribeFromMessages();
  }, [socket, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (!activeConversationId) return;
    getMessages(activeConversationId);
    subscribeToTyping(activeConversationId);

    return () => unsubscribeFromTyping();
  }, [
    getMessages,
    activeConversationId,
    subscribeToTyping,
    unsubscribeFromTyping,
  ]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-background text-foreground">
      <ChatNavRail />

      <ChatSidebar />

      <main
        className={`relative flex-1 flex-col overflow-hidden bg-background ${
          !isLargeScreen && !activeConversationId ? "hidden lg:flex" : "flex"
        }`}
      >
        {activeConversation ? <ChatHeader /> : null}
        <MessageList />
        {activeConversation ? <ChatComposer /> : null}
      </main>
    </div>
  );
}
export default ChatPage;
