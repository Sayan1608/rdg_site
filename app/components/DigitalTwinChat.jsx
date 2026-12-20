"use client";

import { useRef, useState } from "react";

const suggestions = [
  "Tell me about Rimjhim’s career journey",
  "What does she do at Labcorp?",
  "How has her work with data validation evolved?",
];

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef(null);

  async function ask(question) {
    const content = question.trim();
    if (!content || pending) return;

    const nextMessages = [...messages, { role: "user", content }];
    if (nextMessages.length > 14) {
      setError("This conversation has reached its message limit. Refresh the page to start a new chat.");
      return;
    }
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setPending(true);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result?.error || "Something went wrong. Please try again.");
      setMessages([...nextMessages, { role: "assistant", content: result.answer }]);
      requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" }));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Something went wrong. Please try again.");
      setMessages(nextMessages);
    } finally {
      setPending(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    ask(draft);
  }

  return <section id="digital-twin" className="twin-section section-pad">
    <div className="wrap twin-layout">
      <div className="twin-intro">
        <div className="section-kicker"><span>05 / DIGITAL TWIN</span><span className="kicker-line" /></div>
        <h2>Curious about<br />my <em>journey?</em></h2>
        <p>Ask my digital twin about my experience in life sciences, clinical data validation, quality systems, and the work I do today.</p>
        <div className="twin-status"><span className="twin-status-dot" /> GROUNDED IN MY CV &amp; LINKEDIN PROFILE</div>
        <p className="twin-note">AI-generated answers may be incomplete. For confirmed details, please reach out directly.</p>
      </div>

      <div className="twin-chat-card">
        <div className="twin-chat-head">
          <div className="twin-avatar">RD<span>.</span></div>
          <div><b>Rimjhim’s Digital Twin</b><small>CAREER CONVERSATION · AI</small></div>
          <span className="twin-live"><i /> ONLINE</span>
        </div>
        <div className="twin-messages" ref={scrollRef} aria-live="polite" aria-label="Digital twin conversation">
          <div className="twin-message assistant-message"><span className="message-avatar">RD</span><p>Hi, I’m Rimjhim’s digital twin. Ask me about her career path, experience, skills, or professional interests.</p></div>
          {messages.map((message, index) => <div className={`twin-message ${message.role === "user" ? "user-message" : "assistant-message"}`} key={`${message.role}-${index}`}>
            {message.role === "assistant" && <span className="message-avatar">RD</span>}
            <p>{message.content}</p>
          </div>)}
          {pending && <div className="twin-message assistant-message"><span className="message-avatar">RD</span><p className="typing-indicator"><i /><i /><i /><span className="sr-only">Thinking</span></p></div>}
        </div>
        {messages.length === 0 && <div className="twin-suggestions">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => ask(suggestion)}>{suggestion}<span>↗</span></button>)}</div>}
        {error && <p className="twin-error" role="alert">{error}</p>}
        <form className="twin-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="twin-question">Ask Rimjhim’s digital twin</label>
          <input id="twin-question" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask about my experience…" maxLength={1200} disabled={pending} />
          <button type="submit" disabled={pending || !draft.trim()} aria-label="Send question">{pending ? "…" : "→"}</button>
        </form>
        <div className="twin-chat-foot"><span>ANSWERS GROUNDED IN PROFESSIONAL PROFILE</span><span>OPENROUTER · GPT-OSS-120B</span></div>
      </div>
    </div>
  </section>;
}
