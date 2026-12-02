import { NextResponse } from "next/server";

export const runtime = "nodejs";

type GenerationAction = "generate" | "regenerate" | "rewrite" | "expand";

const MODEL = "openai/gpt-oss-120b";
const MAX_PROMPT_LENGTH = 16000;
const MAX_DRAFT_LENGTH = 30000;

export async function POST(request: Request) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "AI generation is not configured yet. Add GROQ_API_KEY to your Vercel environment variables and redeploy." },
      { status: 503 },
    );
  }

  let body: { prompt?: unknown; draft?: unknown; action?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request. Please refresh and try again." }, { status: 400 });
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  const draft = typeof body.draft === "string" ? body.draft.trim() : "";
  const action = body.action as GenerationAction;

  if (!prompt || prompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json({ error: "Your content brief is empty or too long. Please shorten it and try again." }, { status: 400 });
  }
  if (!["generate", "regenerate", "rewrite", "expand"].includes(action)) {
    return NextResponse.json({ error: "Unsupported writing action." }, { status: 400 });
  }
  if (draft.length > MAX_DRAFT_LENGTH) {
    return NextResponse.json({ error: "This draft is too long to process in one request. Please shorten it first." }, { status: 413 });
  }
  if ((action === "rewrite" || action === "expand") && !draft) {
    return NextResponse.json({ error: "Add some draft content before using this action." }, { status: 400 });
  }

  const taskInstruction = {
    generate: "Create the requested content from the brief. Return only the finished content, with useful Markdown headings where appropriate.",
    regenerate: "Create a fresh, meaningfully different version of the requested content. Do not refer to the previous version. Return only the finished content.",
    rewrite: "Improve the supplied draft for clarity, flow, usefulness, grammar and impact while preserving its intended meaning and important details. Follow the brief. Return only the improved content.",
    expand: "Expand the supplied draft with useful detail, examples and explanation while avoiding repetition and unsupported claims. Follow the brief. Return only the expanded content.",
  }[action];

  const userMessage = action === "rewrite" || action === "expand"
    ? `${prompt}\n\nTask: ${taskInstruction}\n\nDraft to work on:\n\n${draft}`
    : `${prompt}\n\nTask: ${taskInstruction}`;

  try {
    const groqResponse = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: "You are Eizora Content Studio, an expert content strategist and editor. Produce original, accurate, audience-focused content. Never invent statistics, research, quotations, sources, product specifications or factual claims. If the brief lacks facts, use careful general wording rather than fabricating details. Follow the requested language and format. Output the content only, without explaining your process.",
          },
          { role: "user", content: userMessage },
        ],
        temperature: 0.7,
        max_completion_tokens: 6000,
      }),
      cache: "no-store",
    });

    if (!groqResponse.ok) {
      if (groqResponse.status === 429) {
        return NextResponse.json(
          { error: "Groq's free usage limit has been reached for now. Please wait a little and try again." },
          { status: 429 },
        );
      }
      if (groqResponse.status === 401 || groqResponse.status === 403) {
        return NextResponse.json(
          { error: "Groq could not authorize this request. Check that the GROQ_API_KEY in Vercel is valid, then redeploy." },
          { status: 502 },
        );
      }
      if (groqResponse.status === 400) {
        return NextResponse.json(
          { error: "Groq rejected this request. Try a shorter brief or a smaller target length." },
          { status: 400 },
        );
      }
      return NextResponse.json(
        { error: "The AI provider is temporarily unavailable. Please try again shortly." },
        { status: 502 },
      );
    }

    const result = await groqResponse.json();
    const content = result?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content.trim()) {
      return NextResponse.json({ error: "The AI provider returned no content. Please try again." }, { status: 502 });
    }

    return NextResponse.json({ content: content.trim(), model: MODEL });
  } catch {
    return NextResponse.json(
      { error: "Could not reach the AI provider. Check your connection and try again." },
      { status: 502 },
    );
  }
}
