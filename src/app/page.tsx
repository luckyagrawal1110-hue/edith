"use client";

import { FormEvent, useState } from "react";

const prompts = [
  "Design a new landing page",
  "Review my codebase",
  "Build an API endpoint",
  "Create a deployment plan",
];

const Icon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const paths: Record<string, React.ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
    chat: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h8M8 14h5" /></>,
    code: <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />,
    folder: <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2H12.2V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.4 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6.2 14h-.2v-2.8h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L7.4 8l1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14H21a1.7 1.7 0 0 0-1.6 1z" /></>,
    mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6" /></>,
    send: <path d="m22 2-7 20-4-9-9-4zM22 2 11 13" />,
    arrow: <path d="m9 18 6-6-6-6" />,
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((current) => [...current, text.trim()]);
    setMessage("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendMessage(message);
  };

  return (
    <main className="edith-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-mark"><span>E</span></div>
            <span className="brand-name">EDITH</span>
          </div>
          <nav className="nav-list" aria-label="Primary">
            <button className="nav-item active"><Icon name="grid" /><span>Command</span></button>
            <button className="nav-item"><Icon name="chat" /><span>Conversations</span></button>
            <button className="nav-item"><Icon name="code" /><span>Workspace</span></button>
            <button className="nav-item"><Icon name="folder" /><span>Projects</span></button>
          </nav>
          <div className="section-label"><span>Recent</span><button aria-label="New conversation"><Icon name="plus" size={16} /></button></div>
          <div className="recent-list">
            <button>System architecture</button>
            <button>Q4 product roadmap</button>
            <button>Code review</button>
          </div>
        </div>
        <div className="sidebar-footer">
          <button className="nav-item"><Icon name="settings" /><span>Settings</span></button>
          <div className="profile">
            <div className="avatar">TS</div>
            <div><strong>Tony Stark</strong><span>Pro workspace</span></div>
            <button aria-label="Search"><Icon name="search" size={17} /></button>
          </div>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="status"><span className="status-dot" /> SYSTEMS ONLINE</div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Search"><Icon name="search" size={18} /></button>
            <button className="new-chat" onClick={() => setMessages([])}><Icon name="plus" size={16} /> New chat</button>
          </div>
        </header>

        <div className="conversation">
          {messages.length === 0 ? (
            <div className="hero">
              <div className="orb" aria-hidden="true"><div className="orb-ring ring-one" /><div className="orb-ring ring-two" /><div className="orb-core" /></div>
              <div className="eyebrow">GOOD EVENING, TONY</div>
              <h1>How can I help?</h1>
              <p>Describe a challenge. I&apos;ll handle the engineering.</p>
              <form className="prompt-box" onSubmit={handleSubmit}>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      sendMessage(message);
                    }
                  }}
                  placeholder="Ask EDITH anything..."
                  aria-label="Message EDITH"
                />
                <div className="prompt-actions">
                  <button type="button" className="attach-button" aria-label="Attach file"><Icon name="plus" size={17} /></button>
                  <div><button type="button" className="mic-button" aria-label="Voice input"><Icon name="mic" size={18} /></button><button type="submit" className="send-button" aria-label="Send message"><Icon name="send" size={17} /></button></div>
                </div>
              </form>
              <div className="suggestions">
                {prompts.map((prompt) => (
                  <button key={prompt} onClick={() => sendMessage(prompt)}><span>{prompt}</span><Icon name="arrow" size={16} /></button>
                ))}
              </div>
            </div>
          ) : (
            <div className="chat-view">
              {messages.map((text, index) => (
                <div className="message-row" key={`${text}-${index}`}>
                  <div className="user-avatar">TS</div><div className="message-bubble">{text}</div>
                </div>
              ))}
              <div className="reply-row"><div className="edith-avatar">E</div><div><strong>EDITH</strong><p>I&apos;m ready. Connect an AI provider or add a command handler to turn this workspace into a live agent.</p></div></div>
              <form className="prompt-box compact" onSubmit={handleSubmit}>
                <textarea value={message} onChange={(event) => setMessage(event.target.value)} onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(message); }
                }} placeholder="Continue the conversation..." aria-label="Message EDITH" />
                <button type="submit" className="send-button" aria-label="Send message"><Icon name="send" size={17} /></button>
              </form>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
