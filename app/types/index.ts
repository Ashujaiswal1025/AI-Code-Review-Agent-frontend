export type IngestionStatus = "idle" | "loading" | "success" | "error";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface SidebarProps {
  repoUrl: string;
  setRepoUrl: (url: string) => void;
  ingestionStatus: IngestionStatus;
  repoName: string | null;
  onIngest: () => void;
  onSuggestionClick: (text: string) => void;
  errorMessage: string | null;
}

export interface ChatPanelProps {
  messages: Message[];
  isTyping: boolean;
  isReady: boolean;
  onSend: (text: string) => void;
  onToggleSidebar?: () => void;
}

export interface MessageBubbleProps {
  message: Message;
}
