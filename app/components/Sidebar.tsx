"use client";

import { useState } from "react";
import { SidebarProps } from "../types";
import StatusBadge from "./StatusBadge";

const SUGGESTED_PROMPTS = [
  { icon: "🔍", text: "Review overall code quality" },
  { icon: "🐛", text: "Find potential bugs" },
  { icon: "🔒", text: "Check for security vulnerabilities" },
  { icon: "⚡", text: "Suggest performance improvements" },
  { icon: "🏗️", text: "Review code architecture" },
];

function validateGithubUrl(url: string): boolean {
  return /^https?:\/\/github\.com\/[\w.-]+\/[\w.-]+(\/.*)?$/.test(url.trim());
}

export default function Sidebar({
  repoUrl,
  setRepoUrl,
  ingestionStatus,
  repoName,
  onIngest,
  onSuggestionClick,
  errorMessage,
}: SidebarProps) {
  const [urlError, setUrlError] = useState<string | null>(null);

  const handleIngest = () => {
    if (!repoUrl.trim()) {
      setUrlError("Please enter a GitHub repository URL");
      return;
    }
    if (!validateGithubUrl(repoUrl)) {
      setUrlError("Please enter a valid GitHub URL (e.g. https://github.com/owner/repo)");
      return;
    }
    setUrlError(null);
    onIngest();
  };

  const handleUrlChange = (value: string) => {
    setRepoUrl(value);
    if (urlError && validateGithubUrl(value)) {
      setUrlError(null);
    }
  };

  return (
    <aside
      className="flex flex-col h-full w-[300px] flex-shrink-0"
      style={{
        background: "#0F0F17",
        borderRight: "1px solid #1E1E2E",
      }}
    >
      {/* Logo header */}
      <div
        className="flex items-center gap-3 px-5 py-5"
        style={{ borderBottom: "1px solid #1E1E2E" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30"
          style={{
            background: "linear-gradient(135deg, #6366F1 0%, #7C3AED 100%)",
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <div>
          <h1 className="text-sm font-semibold tracking-tight" style={{ color: "#F1F5F9" }}>
            CodeReview AI
          </h1>
          <p className="text-xs" style={{ color: "#64748B" }}>
            Powered by Claude
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {/* Repo input section */}
        <div className="space-y-3">
          <label
            className="block text-xs font-medium uppercase tracking-wider"
            style={{ color: "#64748B" }}
          >
            GitHub Repository
          </label>

          <div className="space-y-2">
            <div className="relative">
              <div
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: "#4A4A6A" }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </div>
              <input
                type="text"
                value={repoUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleIngest()}
                placeholder="https://github.com/owner/repo"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl text-xs font-mono transition-colors"
                style={{
                  background: "#12121C",
                  border: `1px solid ${urlError ? "#EF4444" : "#2A2A3E"}`,
                  color: "#F1F5F9",
                  outline: "none",
                }}
                onFocus={(e) => {
                  if (!urlError) {
                    e.currentTarget.style.borderColor = "#6366F1";
                  }
                }}
                onBlur={(e) => {
                  if (!urlError) {
                    e.currentTarget.style.borderColor = "#2A2A3E";
                  }
                }}
                disabled={ingestionStatus === "loading"}
              />
            </div>

            {/* URL validation error */}
            {urlError && (
              <p className="text-xs flex items-center gap-1 animate-fade-in" style={{ color: "#EF4444" }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                {urlError}
              </p>
            )}

            {/* Analyze button */}
            <button
              onClick={handleIngest}
              disabled={ingestionStatus === "loading" || !repoUrl.trim()}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center justify-center gap-2"
              style={{
                background:
                  ingestionStatus === "loading" || !repoUrl.trim()
                    ? "#1E1E35"
                    : "linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)",
                color:
                  ingestionStatus === "loading" || !repoUrl.trim()
                    ? "#4A4A6A"
                    : "#F1F5F9",
                border: `1px solid ${
                  ingestionStatus === "loading" || !repoUrl.trim()
                    ? "#2A2A3E"
                    : "transparent"
                }`,
                cursor:
                  ingestionStatus === "loading" || !repoUrl.trim()
                    ? "not-allowed"
                    : "pointer",
                boxShadow:
                  ingestionStatus === "loading" || !repoUrl.trim()
                    ? "none"
                    : "0 4px 15px rgba(99, 102, 241, 0.3)",
              }}
            >
              {ingestionStatus === "loading" ? (
                <>
                  <svg
                    className="animate-spin"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.3" />
                    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  Ingesting...
                </>
              ) : (
                <>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  Analyze Repository
                </>
              )}
            </button>
          </div>

          {/* Status badge */}
          <StatusBadge
            status={ingestionStatus}
            repoName={repoName}
            errorMessage={errorMessage}
          />
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #1E1E2E" }} />

        {/* Suggested prompts */}
        <div className="space-y-2.5">
          <p
            className="text-xs font-medium uppercase tracking-wider"
            style={{ color: "#64748B" }}
          >
            Quick Reviews
          </p>

          <div className="space-y-1.5">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt.text}
                onClick={() => onSuggestionClick(prompt.text)}
                disabled={ingestionStatus !== "success"}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-left transition-all duration-150"
                style={{
                  background: "transparent",
                  border: "1px solid #1E1E2E",
                  color:
                    ingestionStatus === "success" ? "#94A3B8" : "#3A3A5A",
                  cursor:
                    ingestionStatus === "success" ? "pointer" : "not-allowed",
                }}
                onMouseEnter={(e) => {
                  if (ingestionStatus === "success") {
                    e.currentTarget.style.background = "rgba(99, 102, 241, 0.08)";
                    e.currentTarget.style.borderColor = "rgba(99, 102, 241, 0.25)";
                    e.currentTarget.style.color = "#c4b5fd";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.borderColor = "#1E1E2E";
                  e.currentTarget.style.color =
                    ingestionStatus === "success" ? "#94A3B8" : "#3A3A5A";
                }}
              >
                <span className="text-base leading-none">{prompt.icon}</span>
                <span className="leading-snug">{prompt.text}</span>
              </button>
            ))}
          </div>

          {ingestionStatus !== "success" && (
            <p className="text-xs text-center py-1" style={{ color: "#3A3A5A" }}>
              Ingest a repo to unlock
            </p>
          )}
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-4 py-3 flex items-center justify-between"
        style={{ borderTop: "1px solid #1E1E2E" }}
      >
        <span className="text-xs" style={{ color: "#3A3A5A" }}>
          v1.0.0
        </span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10B981" }} />
          <span className="text-xs" style={{ color: "#3A3A5A" }}>
            Online
          </span>
        </div>
      </div>
    </aside>
  );
}
