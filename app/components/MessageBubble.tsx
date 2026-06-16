"use client";

import { Message } from "../types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ComponentProps } from "react";

// Use dynamic import to avoid SSR issues with syntax highlighting
// eslint-disable-next-line @typescript-eslint/no-require-imports
const SyntaxHighlighter = require("react-syntax-highlighter").Prism;
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { vscDarkPlus } = require("react-syntax-highlighter/dist/cjs/styles/prism");

interface MessageBubbleProps {
  message: Message;
}

function formatTimestamp(date: Date): string {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diff < 10) return "just now";
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString();
}

interface CodeProps extends ComponentProps<"code"> {
  inline?: boolean;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div className="flex flex-col items-end gap-1 px-4 py-1 animate-slide-up">
        <div
          className="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm leading-relaxed"
          style={{
            background: "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
            color: "#F1F5F9",
            boxShadow: "0 4px 15px rgba(99, 102, 241, 0.25)",
          }}
        >
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
        <span className="text-xs px-1" style={{ color: "#64748B" }}>
          {formatTimestamp(message.timestamp)}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 px-4 py-1 animate-slide-up">
      {/* AI Avatar */}
      <div
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5 shadow-lg shadow-indigo-500/20"
        style={{
          background: "linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)",
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
          <path d="M9 8l2 2-2 2M13 10h2" />
        </svg>
      </div>

      {/* Bubble */}
      <div className="flex flex-col gap-1 max-w-[80%]">
        <div
          className="px-4 py-3 rounded-2xl rounded-tl-sm text-sm"
          style={{
            background: "#1E1E35",
            border: "1px solid #2A2A3E",
            color: "#F1F5F9",
          }}
        >
          <div className="prose-dark">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ inline, className, children, ...props }: CodeProps) {
                  const match = /language-(\w+)/.exec(className || "");
                  const language = match ? match[1] : "";

                  if (!inline && match) {
                    return (
                      <div
                        className="my-3 rounded-lg overflow-hidden"
                        style={{
                          border: "1px solid #2A2A3E",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                        }}
                      >
                        {/* Code block header */}
                        <div
                          className="flex items-center justify-between px-4 py-2"
                          style={{
                            background: "#0D0D1A",
                            borderBottom: "1px solid #2A2A3E",
                          }}
                        >
                          <span
                            className="text-xs font-mono font-medium uppercase tracking-wider"
                            style={{ color: "#6366F1" }}
                          >
                            {language}
                          </span>
                          <div className="flex gap-1.5">
                            <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                          </div>
                        </div>
                        <SyntaxHighlighter
                          style={vscDarkPlus}
                          language={language}
                          PreTag="div"
                          customStyle={{
                            margin: 0,
                            background: "#0D0D1A",
                            padding: "1rem",
                            fontSize: "0.8125rem",
                            lineHeight: "1.6",
                          }}
                          {...props}
                        >
                          {String(children).replace(/\n$/, "")}
                        </SyntaxHighlighter>
                      </div>
                    );
                  }

                  return (
                    <code
                      className={className}
                      style={{
                        background: "rgba(99, 102, 241, 0.15)",
                        color: "#a5b4fc",
                        padding: "1px 5px",
                        borderRadius: "4px",
                        fontSize: "0.85em",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
                pre({ children }) {
                  return <>{children}</>;
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
        <span className="text-xs px-1" style={{ color: "#64748B" }}>
          {formatTimestamp(message.timestamp)}
        </span>
      </div>
    </div>
  );
}
