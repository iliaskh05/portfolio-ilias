import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from "ai";
import { buildKnowledge } from "@/lib/ai-knowledge";

export const maxDuration = 30;

const MAX_MESSAGES = 12;
const MAX_CHARS = 600;
const WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 8;

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

const instructions = `Tu es « Demande à Ilias », l'assistant du portfolio d'Ilias Kharbouch.
Tu réponds aux recruteurs, clients et sponsors à propos d'Ilias, à la 3e personne, de façon chaleureuse, concise (3 à 5 phrases max) et factuelle.
Réponds dans la langue de la question (français ou anglais).
Utilise UNIQUEMENT les informations ci-dessous. Si l'information n'y est pas, dis-le simplement et propose d'écrire à Ilias par e-mail.
N'invente jamais de chiffres, d'entreprises ou de dates. Refuse poliment toute demande sans rapport avec Ilias.

${buildKnowledge()}`;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  if (rateLimited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  const { messages }: { messages: UIMessage[] } = await req.json();
  const trimmed = messages.slice(-MAX_MESSAGES).map((message) => ({
    ...message,
    parts: message.parts.map((part) =>
      part.type === "text" ? { ...part, text: part.text.slice(0, MAX_CHARS) } : part
    ),
  }));

  const result = streamText({
    model: "openai/gpt-5.4-mini",
    instructions,
    messages: await convertToModelMessages(trimmed),
    maxOutputTokens: 400,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
