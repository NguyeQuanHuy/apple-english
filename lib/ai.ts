import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

/** Server-only helpers for the AI routes. Never import this from a client component. */

const MODEL = "claude-haiku-5-5";

export const aiError = (code: "off" | "login" | "limit" | "busy" | "input" | "failed" | "quota" | "nocaptions", status: number) => NextResponse.json({ error: code }, { status });

/**
 * Every AI call costs money, so it needs a signed-in learner with turns left today.
 * The count lives in Postgres (take_ai_turn in docs/ai-usage.sql) where the browser can't change it.
 */
export async function takeTurn(req: Request, needsClaude = true): Promise<{ left: number } | NextResponse> {
  if (needsClaude && !process.env.ANTHROPIC_API_KEY) return aiError("off", 503);
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return aiError("login", 401);
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    global: { headers: { Authorization: auth } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error, status } = await db.rpc("take_ai_turn");
  if (error) {
    console.error("take_ai_turn", status, error.message);
    return status === 401 || status === 403 ? aiError("login", 401) : aiError("failed", 502);
  }
  if (data === -1) return aiError("limit", 429);
  if (typeof data !== "number" || data < 0) return aiError("busy", 429);
  return { left: data };
}

type Msg = { role: "user" | "assistant"; content: string };

async function call(body: object, version: string) {
  return fetch(`${process.env.ANTHROPIC_BASE_URL ?? "https://api.anthropic.com"}/v1/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY!, "anthropic-version": version },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(25_000),
  });
}

/** Asks Claude for an answer that fits `schema`. Returns null when no usable answer came back. */
export async function askJson<T>(opts: { system: string; messages: Msg[]; schema: object; maxTokens?: number }): Promise<T | null> {
  const base = { model: MODEL, max_tokens: opts.maxTokens ?? 1500, messages: opts.messages };
  try {
    let res = await call({ ...base, system: opts.system, output_config: { effort: "low", format: { type: "json_schema", schema: opts.schema } } }, "2026-10-21");
    if (res.status === 400) {
      // Fall back to asking for JSON in words if the API rejects the structured-output settings
      console.error("structured output rejected", (await res.text()).slice(0, 300));
      res = await call({ ...base, system: `${opts.system}\n\nAnswer with one JSON object only, no other text, matching this JSON schema:\n${JSON.stringify(opts.schema)}` }, "2023-06-01");
    }
    if (!res.ok) {
      console.error("anthropic", res.status, (await res.text()).slice(0, 300));
      return null;
    }
    const data = await res.json();
    const text: string = (data.content ?? []).map((c: { type: string; text?: string }) => (c.type === "text" ? c.text ?? "" : "")).join("");
    return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)) as T;
  } catch (e) {
    console.error("anthropic", e instanceof Error ? e.message : e);
    return null;
  }
}
