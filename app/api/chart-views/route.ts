// Charts page visit counter. Counts each browser once per UTC day (cookie only, nothing about the visitor is stored).
// Uses the shared Upstash Redis (KV_REST_API_URL / KV_REST_API_TOKEN). Key: hixon:charts:views
const KEY = "hixon:charts:views";
const COOKIE = "hx_cv";
const BOT = /bot|crawl|spider|preview|slurp|facebookexternalhit|embed|headless/i;

export const dynamic = "force-dynamic";

async function redis(cmd: string[]): Promise<number | null> {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(cmd),
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result: string | number | null };
    return Number(data.result ?? 0);
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const today = new Date().toISOString().slice(0, 10);
  const seen = (request.headers.get("cookie") ?? "").includes(`${COOKIE}=${today}`);
  const isBot = BOT.test(request.headers.get("user-agent") ?? "");
  const count = await redis(seen || isBot ? ["GET", KEY] : ["INCR", KEY]);
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (!seen && !isBot && count !== null) {
    headers.append("Set-Cookie", `${COOKIE}=${today}; Path=/; Max-Age=86400; SameSite=Lax; Secure; HttpOnly`);
  }
  return Response.json({ count }, { headers });
}
