import { careerContext } from "../../../lib/career-context.js";

const MODEL = "openai/gpt-oss-120b";
const MAX_MESSAGES = 14;
const MAX_MESSAGE_LENGTH = 1200;

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_AP_KEY || process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "The digital twin is not configured yet. Please try again later." }, { status: 503 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Please send a valid chat message." }, { status: 400 });
  }

  const incoming = payload?.messages;
  if (!Array.isArray(incoming) || incoming.length < 1 || incoming.length > MAX_MESSAGES) {
    return Response.json({ error: "This conversation is too long. Start a new chat and try again." }, { status: 400 });
  }

  const messages = incoming.map((message) => {
    if (!message || !["user", "assistant"].includes(message.role) || typeof message.content !== "string") return null;
    const content = message.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) return null;
    return { role: message.role, content };
  });

  if (messages.some((message) => !message) || messages.at(-1)?.role !== "user") {
    return Response.json({ error: "Please send a valid message to continue." }, { status: 400 });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://127.0.0.1:3000",
        "X-Title": "Rimjhim Dasgupta Professional Portfolio",
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.2,
        max_tokens: 500,
        messages: [
          { role: "system", content: careerContext },
          ...messages,
        ],
      }),
      signal: AbortSignal.timeout(45000),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("OpenRouter request failed", response.status);
      return Response.json({ error: "I couldn't reach the digital twin right now. Please try again in a moment." }, { status: 502 });
    }

    const result = await response.json();
    const answer = result?.choices?.[0]?.message?.content;
    if (typeof answer !== "string" || !answer.trim()) {
      return Response.json({ error: "The digital twin returned an empty reply. Please try another question." }, { status: 502 });
    }

    return Response.json({ answer: answer.trim() }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Digital twin request error", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "The digital twin is taking longer than expected. Please try again." }, { status: 504 });
  }
}
