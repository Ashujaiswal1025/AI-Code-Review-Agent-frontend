"use client";

import { useRef, useEffect, useState, KeyboardEvent } from "react";
import { ChatPanelProps, Message } from "../types";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";

export default function ChatPanel({
  messages,
  isTyping,
  isReady,
  onSend,
  onToggleSidebar,
}: ChatPanelProps) {
  const [inputMessage, setInputMessage] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Auto-resize textarea
  const handleInput = (value: string) => {
    setInputMessage(value);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      const maxHeight = 4 * 24 + 24; // ~4 rows
      textareaRef.current.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    }
  };

  const handleSend = () => {
    const trimmed = inputMessage.trim();
    if (!trimmed || !isReady || isTyping) return;
    onSend(trimmed);
    setInputMessage("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = inputMessage.trim().length > 0 && isReady && !isTyping;

  return (
    <main
      className="flex-1 flex flex-col h-full overflow-hidden"
      style={{ background: "#0A0A0F" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center gap-3 px-6 py-4 flex-shrink-0"
        style={{ borderBottom: "1px solid #1A1A2A" }}
      >
        {onToggleSidebar && (
          <button 
            onClick={onToggleSidebar}
            className="md:hidden flex-shrink-0 text-[#64748B] hover:text-[#F1F5F9] transition-colors"
            title="Toggle Sidebar"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        )}
        <div className="flex items-center gap-2.5">
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: isReady ? "#10B981" : "#3A3A5A",
              boxShadow: isReady ? "0 0 6px #10B981" : "none",
              transition: "all 0.3s",
            }}
          />
          <span
            className="text-sm font-medium"
            style={{ color: isReady ? "#F1F5F9" : "#64748B" }}
          >
            {isReady ? "Code Review Session" : "No Repository Loaded"}
          </span>
        </div>

        {messages.length > 0 && (
          <span
            className="ml-auto text-xs px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(99, 102, 241, 0.12)",
              color: "#6366F1",
              border: "1px solid rgba(99, 102, 241, 0.2)",
            }}
          >
            {messages.length} message{messages.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto py-4">
        {messages.length === 0 && !isTyping ? (
          /* Empty state */
          <div className="flex flex-col items-center justify-center h-full gap-5 px-8 animate-fade-in">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{
                background: "rgba(99, 102, 241, 0.08)",
                border: "1px solid rgba(99, 102, 241, 0.15)",
              }}
            >
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#6366F1"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ opacity: 0.7 }}
              >
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </svg>
            </div>
            <div className="text-center space-y-2 max-w-sm">
              <h2 className="text-base font-semibold" style={{ color: "#F1F5F9" }}>
                Analyze a repository to start
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "#64748B" }}>
                Enter a GitHub URL in the sidebar and click{" "}
                <span style={{ color: "#6366F1" }}>Analyze Repository</span> to begin
                your AI-powered code review session.
              </p>
            </div>

            {/* Feature hints */}
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              {[
                "Code quality analysis",
                "Bug detection",
                "Security scanning",
                "Performance tips",
              ].map((feat) => (
                <span
                  key={feat}
                  className="text-xs px-3 py-1.5 rounded-full"
                  style={{
                    background: "#12121C",
                    border: "1px solid #2A2A3E",
                    color: "#64748B",
                  }}
                >
                  {feat}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-1 pb-2">
            {messages.map((message: Message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isTyping && <TypingIndicator />}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div
        className="flex-shrink-0 px-4 py-4"
        style={{ borderTop: "1px solid #1A1A2A" }}
      >
        <div
          className="flex items-end gap-3 p-3 rounded-2xl transition-all duration-200"
          style={{
            background: "#12121C",
            border: `1px solid ${
              isReady ? "#2A2A3E" : "#1A1A2A"
            }`,
          }}
          onFocusCapture={(e) => {
            if (isReady) {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#6366F1";
              (e.currentTarget as HTMLDivElement).style.boxShadow =
                "0 0 0 3px rgba(99, 102, 241, 0.08)";
            }
          }}
          onBlurCapture={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = isReady
              ? "#2A2A3E"
              : "#1A1A2A";
            (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
          }}
        >
          <textarea
            ref={textareaRef}
            value={inputMessage}
            onChange={(e) => handleInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isReady
                ? "Ask about the code... (Enter to send, Shift+Enter for new line)"
                : "Ingest a repository to start chatting..."
            }
            disabled={!isReady || isTyping}
            rows={1}
            className="flex-1 bg-transparent text-sm leading-6 py-1 placeholder-shown:truncate"
            style={{
              color: isReady ? "#F1F5F9" : "#3A3A5A",
              outline: "none",
              fontFamily: "inherit",
              maxHeight: "120px",
              overflowY: "auto",
              resize: "none",
            }}
          />

          {/* Send button */}
          <button
            onClick={handleSend}
            disabled={!canSend}
            className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
            style={{
              background: canSend
                ? "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)"
                : "#1E1E35",
              color: canSend ? "#F1F5F9" : "#3A3A5A",
              cursor: canSend ? "pointer" : "not-allowed",
              border: canSend ? "none" : "1px solid #2A2A3E",
              boxShadow: canSend ? "0 4px 12px rgba(99, 102, 241, 0.3)" : "none",
              transform: canSend ? "scale(1)" : "scale(0.95)",
            }}
            title="Send message (Enter)"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        {/* Keyboard hint */}
        <p className="text-center mt-2 text-xs" style={{ color: "#3A3A5A" }}>
          ↵ Send · ⇧↵ New line
        </p>
      </div>
    </main>
  );
}
