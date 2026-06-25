import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { MessageCircle, X, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";

const WELCOME: UIMessage = {
  id: "welcome",
  role: "assistant",
  parts: [
    {
      type: "text",
      text: "Hi! I'm the **EatEpic Assistant**. I can help you understand what we do, how to partner with us, or where to find careers, vendors, and contact info. What would you like to know?",
    },
  ],
};

const SUGGESTIONS = [
  "What does EatEpic do?",
  "How do vendors join?",
  "Are you hiring?",
  "How can I contact you?",
];

function partsToText(parts: UIMessage["parts"]) {
  return parts.map((p) => (p.type === "text" ? p.text : "")).join("");
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    messages: [WELCOME],
  });

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const handleSubmit = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <>
      {/* Launcher */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-5 z-[60] flex h-[min(600px,calc(100vh-7rem))] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-xl border border-border bg-background shadow-2xl">
          <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">EatEpic</p>
              <h3 className="text-sm font-semibold text-foreground">Assistant</h3>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Online
            </span>
          </header>

          <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((m) => {
              const text = partsToText(m.parts);
              const toolParts = m.parts.filter(
                (p): p is Extract<typeof p, { type: `tool-${string}` }> =>
                  typeof p.type === "string" && p.type.startsWith("tool-"),
              );
              if (!text && toolParts.length === 0) return null;
              const isUser = m.role === "user";
              return (
                <div key={m.id} className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}>
                  {text && (
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                        isUser
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{text}</p>
                      ) : (
                        <div className="prose prose-sm max-w-none dark:prose-invert prose-p:my-1 prose-ul:my-1 prose-ol:my-1">
                          <ReactMarkdown>{text}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  )}
                  {toolParts.map((tp, i) => {
                    const anyTp = tp as unknown as {
                      state?: string;
                      output?: { ok?: boolean; message?: string; email?: string; interest?: string };
                      input?: { email?: string; interest?: string };
                    };
                    const state = anyTp.state ?? "";
                    const running = state === "input-streaming" || state === "input-available";
                    const out = anyTp.output;
                    return (
                      <div
                        key={`${m.id}-tool-${i}`}
                        className="w-[85%] rounded-xl border border-border bg-card px-3 py-2 text-xs"
                      >
                        {running && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            Saving your details…
                          </div>
                        )}
                        {out?.ok && (
                          <div className="flex items-start gap-2 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                            <div>
                              <p className="font-medium">Submission confirmed</p>
                              <p className="text-muted-foreground">
                                {out.email} · interest: <span className="capitalize">{out.interest}</span>
                              </p>
                            </div>
                          </div>
                        )}
                        {out && out.ok === false && (
                          <div className="flex items-start gap-2 text-destructive">
                            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                            <p>{out.message ?? "Submission failed."}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {status === "submitted" && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-muted px-3.5 py-2 text-sm text-muted-foreground">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Thinking…
                </div>
              </div>
            )}
          </div>

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-1.5 border-t border-border px-3 py-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSubmit(s)}
                  className="rounded-full border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(input);
            }}
            className="flex items-end gap-2 border-t border-border bg-card p-3"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(input);
                }
              }}
              placeholder="Ask anything about EatEpic…"
              rows={1}
              className="max-h-32 min-h-[40px] flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
