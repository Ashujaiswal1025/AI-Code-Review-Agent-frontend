"use client";

import { useState, useCallback, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatPanel from "./components/ChatPanel";
import { IngestionStatus, Message } from "./types";

function generateId(): string {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function extractRepoName(url: string): string | null {
  try {
    const match = url.match(/github\.com\/([^/]+\/[^/\s?#]+)/);
    return match ? match[1].replace(/\.git$/, "") : null;
  } catch {
    return null;
  }
}

function loadChatHistory(repoName: string): Message[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(`chat_history:${repoName}`);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    return parsed.map((m: Message & { timestamp: string }) => ({
      ...m,
      timestamp: new Date(m.timestamp),
    }));
  } catch {
    return [];
  }
}

function saveChatHistory(repoName: string, messages: Message[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(`chat_history:${repoName}`, JSON.stringify(messages));
  } catch {
    // Storage unavailable
  }
}

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("");
  const [repoName, setRepoName] = useState<string | null>(null);
  const [ingestionStatus, setIngestionStatus] = useState<IngestionStatus>("idle");
  const [ingestionError, setIngestionError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (repoName && ingestionStatus === "success") {
      const history = loadChatHistory(repoName);
      // eslint-disable-next-line
      if (history.length > 0) setMessages(history);
    }
  }, [repoName, ingestionStatus]);

  useEffect(() => {
    if (repoName && messages.length > 0) {
      saveChatHistory(repoName, messages);
    }
  }, [messages, repoName]);

  const handleIngest = useCallback(async () => {
    const trimmedUrl = repoUrl.trim();
    const extracted = extractRepoName(trimmedUrl);

    if (!extracted) {
      setIngestionStatus("error");
      setIngestionError("Could not extract repository name from URL");
      return;
    }

    setIngestionStatus("loading");
    setIngestionError(null);
    setMessages([]);

    try {
      const response = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo_url: trimmedUrl }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Server error: ${response.status}`);
      }

      await response.json();
      setRepoName(extracted);
      setIngestionStatus("success");
    } catch (err) {
      setIngestionStatus("error");
      setIngestionError(
        err instanceof Error ? err.message : "Failed to ingest repository"
      );
    }
  }, [repoUrl]);



  const handleSendMessage = useCallback(
    async (text: string) => {
      if (!repoName || !text.trim()) return;

      const userMessage: Message = {
        id: generateId(),
        role: "user",
        content: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);
      setIsTyping(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text.trim(), repo_name: repoName }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `Server error: ${response.status}`);
        }

        const data = await response.json();

        const assistantMessage: Message = {
          id: generateId(),
          role: "assistant",
          content: data.response || "No response received.",
          timestamp: new Date(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        const errorMessage: Message = {
          id: generateId(),
          role: "assistant",
          content: `⚠️ **Error:** ${
            err instanceof Error ? err.message : "Failed to get response"
          }\n\nPlease try again.`,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      } finally {
        setIsTyping(false);
      }
    },
    [repoName]
  );

  const handleSuggestionClick = useCallback((text: string) => {
    setIsSidebarOpen(false);
    handleSendMessage(text);
  }, [handleSendMessage]);

  return (
    <div
      className="flex h-screen overflow-hidden relative"
      style={{ background: "#0A0A0F", color: "#F1F5F9" }}
    >
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div 
        className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar
          repoUrl={repoUrl}
          setRepoUrl={setRepoUrl}
          ingestionStatus={ingestionStatus}
          repoName={repoName}
          onIngest={() => {
            handleIngest();
            setIsSidebarOpen(false);
          }}
          onSuggestionClick={handleSuggestionClick}
          errorMessage={ingestionError}
        />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <ChatPanel
          messages={messages}
          isTyping={isTyping}
          isReady={ingestionStatus === "success"}
          onSend={handleSendMessage}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />
      </div>
    </div>
  );
}