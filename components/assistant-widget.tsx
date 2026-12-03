"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { LoaderCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hi, I’m BB Assistant. How can I help you?",
    },
  ]);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || pending) return;

    const nextMessages = [...messages, { role: "user" as const, content: text }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setPending(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const result: { reply?: string; error?: string } = await response.json();

      if (!response.ok) {
        setError(result.error ?? "The assistant couldn’t reply. Please try again.");
        return;
      }

      if (!result.reply) {
        setError("The assistant returned an empty reply. Please try again.");
        return;
      }

      setMessages((current) => [
        ...current,
        { role: "assistant", content: result.reply! },
      ]);
    } catch {
      setError("Couldn’t reach the assistant. Check your connection and try again.");
    } finally {
      setPending(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="fixed right-4 top-[78px] z-[60] flex flex-col items-end sm:right-6">
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close BB Assistant" : "Open BB Assistant"}
        onClick={() => setOpen((current) => !current)}
        className="inline-flex w-[220px] items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-left shadow-lg shadow-black/20 transition-colors hover:bg-slate-50"
      >
        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-slate-200">
          <Image
            src="/profile4.png"
            alt=""
            fill
            sizes="32px"
            className="object-cover object-top"
          />
        </span>
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-slate-950">
            BB Assistant
          </span>
          <span className="block text-[10px] text-slate-600">
            How can I help you?
          </span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.section
            aria-label="BB Assistant chat"
            initial={{ opacity: 0, y: -28, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.78 }}
            transition={{
              opacity: { duration: 0.16 },
              scale: { type: "spring", stiffness: 380, damping: 25, mass: 0.75 },
              y: { type: "spring", stiffness: 380, damping: 25, mass: 0.75 },
            }}
            className="mt-3 flex h-[min(400px,calc(100dvh-140px))] w-[min(300px,calc(100vw-32px))] origin-top-right flex-col overflow-hidden rounded-[22px] border border-white/80 bg-gradient-to-br from-white/95 via-white/90 to-blue-50/85 text-slate-900 shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          >
          <header className="flex items-center justify-between border-b border-slate-200/80 bg-white/60 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
                <Image
                  src="/profile4.png"
                  alt="Bobby Balyan"
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-950">Bobby</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  BB Assistant
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={17} />
            </button>
          </header>

          <div
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-white/20 p-4"
          >
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex items-end gap-2 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <span className="relative mb-0.5 h-6 w-6 shrink-0 overflow-hidden rounded-full border border-white shadow-sm">
                    <Image
                      src="/profile4.png"
                      alt=""
                      fill
                      sizes="24px"
                      className="object-cover object-top"
                    />
                  </span>
                )}
                <div
                  className={`max-w-[82%] whitespace-pre-wrap px-3.5 py-2.5 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-2xl rounded-br-md bg-slate-900 text-white shadow-sm"
                      : "rounded-2xl rounded-bl-md border border-white/90 bg-white/80 text-slate-800 shadow-sm"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
            {pending && (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <LoaderCircle size={14} className="animate-spin" />
                BB Assistant is thinking…
              </div>
            )}
            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs leading-5 text-red-700">
                {error}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200/80 bg-white/55 p-3">
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white/85 p-2 shadow-sm transition-colors focus-within:border-blue-400">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                aria-label="Message BB Assistant"
                placeholder="Message Bobby’s assistant..."
                maxLength={1000}
                rows={1}
                className="max-h-24 min-h-9 flex-1 resize-y bg-transparent px-1 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || pending}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-white transition-colors hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] leading-4 text-slate-500">
              Replies use Gemini. Please don’t share sensitive information.
            </p>
          </form>
          </motion.section>
        )}
      </AnimatePresence>

    </div>
  );
}
