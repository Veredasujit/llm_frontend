
"use client";

import {
  useState,
  useRef,
  useEffect,
  KeyboardEvent,
  ChangeEvent,
} from "react";

type Language = "english" | "hindi" | "maithili" | "kannada";

type Message = {
  id: string;
  text: string;
  sender: "user" | "ai";
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const languages: {
  value: Language;
  label: string;
}[] = [
  { value: "english", label: "🇬🇧 English" },
  { value: "hindi", label: "🇮🇳 हिंदी" },
  { value: "maithili", label: "मैथिली" },
  { value: "kannada", label: "ಕನ್ನಡ" },
];

const suggestions = [
  "Explain artificial intelligence",
  "नमस्ते, अहाँ केहन छी?",
  "Translate English to Hindi",
  "ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [language, setLanguage] = useState<Language>("english");
 const [sessionId, setSessionId] = useState<string>(
  () => crypto.randomUUID()
);

  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);

  const chatAreaRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  

  // Auto scroll
  useEffect(() => {
    if (chatAreaRef.current) {
      chatAreaRef.current.scrollTo({
        top: chatAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isSending]);

  // Send message
  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();

    if (!message || isSending || !sessionId) return;

    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: message,
        sender: "user",
      },
    ]);

    setInput("");
    setIsSending(true);

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          language,
          session_id: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      if (typeof data.response !== "string") {
        throw new Error("Invalid API response");
      }

      if (data.session_id) {
        setSessionId(data.session_id);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: data.response,
          sender: "ai",
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          text: "Sorry, I could not connect to the AI server. Please check your backend.",
          sender: "ai",
        },
      ]);
    } finally {
      setIsSending(false);
      textareaRef.current?.focus();
    }
  };

  // New chat
  const newChat = async () => {
    if (isSending) return;

    try {
      if (sessionId) {
        await fetch(`${API_URL}/reset`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            session_id: sessionId,
          }),
        });
      }
    } catch (error) {
      console.error("Reset error:", error);
    }

    setMessages([]);
    setSessionId(crypto.randomUUID());
    setInput("");
    textareaRef.current?.focus();
  };

  // Input change and auto resize
  const handleInputChange = (
    event: ChangeEvent<HTMLTextAreaElement>
  ) => {
    setInput(event.target.value);

    event.target.style.height = "auto";

    event.target.style.height =
      Math.min(event.target.scrollHeight, 160) + "px";
  };

  // Enter to send
  const handleKeyDown = (
    event: KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex h-dvh overflow-hidden bg-[#f8fafc] text-slate-900">

      {/* Sidebar */}
      <aside className="hidden w-[270px] shrink-0 flex-col border-r border-slate-200 bg-white p-5 md:flex">

        {/* Brand */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold text-white">
            AI
          </div>

          <h2 className="text-lg font-bold">
            Multilingual AI
          </h2>
        </div>

        {/* New Chat */}
        <button
          onClick={newChat}
          disabled={isSending}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:opacity-50"
        >
          <span className="text-xl">＋</span>
          New Chat
        </button>

        {/* Languages */}
        <div className="mt-10">
          <p className="mb-5 text-xs font-bold tracking-widest text-slate-400">
            SUPPORTED LANGUAGES
          </p>

          <div className="space-y-4 text-sm text-slate-600">
            <div>🇮🇳 Hindi</div>
            <div>🇬🇧 English</div>
            <div>मैथिली Maithili</div>
            <div>ಕನ್ನಡ Kannada</div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-5 text-sm text-slate-500">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Local AI Model
        </div>
      </aside>

      {/* Main */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* Header */}
        <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">

          <div>
            <h3 className="font-bold text-slate-800">
              AI Assistant
            </h3>

            <p className="text-xs text-slate-500">
              Powered by your fine-tuned Qwen model
            </p>
          </div>

          <div className="rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
            ● Local Model
          </div>
        </header>

        {/* Chat Area */}
        <section
          ref={chatAreaRef}
          className="flex flex-1 flex-col overflow-y-auto px-4 py-8 md:px-10"
        >

          {/* Welcome */}
          {messages.length === 0 && (
            <div className="m-auto flex w-full max-w-2xl flex-col items-center text-center">

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-4xl text-violet-600">
                ✦
              </div>

              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                How can I help you?
              </h1>

              <p className="mt-4 text-sm text-slate-500 md:text-base">
                Ask anything in Hindi, English, Maithili or Kannada.
              </p>

              {/* Suggestions */}
              <div className="mt-8 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                    disabled={isSending || !sessionId}
                    className="rounded-xl border border-slate-200 bg-white p-4 text-left text-sm text-slate-600 transition hover:border-violet-400 hover:bg-violet-50 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === "user"
                    ? "flex-row-reverse"
                    : "flex-row"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    message.sender === "user"
                      ? "bg-slate-200 text-slate-700"
                      : "bg-violet-600 text-white"
                  }`}
                >
                  {message.sender === "user" ? "You" : "AI"}
                </div>

                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.sender === "user"
                      ? "bg-violet-600 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {/* Typing */}
            {isSending && (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                  AI
                </div>

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                  Thinking...
                </div>
              </div>
            )}

          </div>
        </section>

        {/* Composer */}
        <div className="shrink-0 border-t border-slate-200 bg-white px-4 py-5 md:px-8">

          <div className="mx-auto max-w-3xl">

            {/* Language Selector */}
            <div className="mb-3 flex flex-wrap items-center gap-3">

              <label
                htmlFor="languageSelect"
                className="text-sm font-medium text-slate-600"
              >
                Response Language:
              </label>

              <select
                id="languageSelect"
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value as Language)
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-violet-500"
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Input */}
            <div className="flex items-end gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100">

              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder="Message your AI assistant..."
                rows={1}
                className="max-h-40 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm leading-6 outline-none placeholder:text-slate-400"
              />

              <button
                onClick={() => sendMessage()}
                disabled={isSending || !input.trim() || !sessionId}
                title="Send"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-2xl text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ↑
              </button>
            </div>

            {/* Disclaimer */}
            <p className="mt-3 text-center text-xs text-slate-400">
              AI can make mistakes. Verify important information.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
