import { NextResponse } from "next/server";
import { validateLead } from "@/lib/leadValidation";

type LeadPayload = {
  name?: string;
  contact?: string;
  message?: string;
  service?: string;
};

const leadAttempts = new Map<string, number>();
const RATE_LIMIT_MS = 30_000;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getSupabaseRestUrl(value: string) {
  return `${value.replace(/\/rest\/v1\/?$/, "").replace(/\/$/, "")}/rest/v1/leads`;
}

export async function POST(request: Request) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const lastAttempt = leadAttempts.get(ip);

  if (!botToken || !chatId) {
    return NextResponse.json(
      { message: "Telegram is not configured" },
      { status: 500 }
    );
  }

  if (lastAttempt && now - lastAttempt < RATE_LIMIT_MS) {
    return NextResponse.json(
      { message: "You can only submit a request once every 30 seconds" },
      { status: 429 }
    );
  }

  let payload: LeadPayload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request body" },
      { status: 400 }
    );
  }

  const name = payload.name?.trim() ?? "";
  const contact = payload.contact?.trim() ?? "";
  const message = payload.message?.trim() ?? "";
  const service = payload.service?.trim() ?? "Not selected";

  const validationError = validateLead({ name, contact, message });

  if (validationError) {
    return NextResponse.json(
      { message: validationError },
      { status: 400 }
    );
  }

  if (supabaseUrl && supabaseServiceRoleKey) {
    const supabaseResponse = await fetch(getSupabaseRestUrl(supabaseUrl), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseServiceRoleKey,
        Authorization: `Bearer ${supabaseServiceRoleKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name,
        contact,
        message,
        service,
        status: "new",
        source: "landing",
      }),
    });

    if (!supabaseResponse.ok) {
      return NextResponse.json(
        { message: "Failed to save the request to the database" },
        { status: 502 }
      );
    }
  }

  const text = [
    "<b>New request from ELITE.DEV website</b>",
    "",
    `<b>Service:</b> ${escapeHtml(service)}`,
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Contact:</b> ${escapeHtml(contact)}`,
    `<b>Message:</b> ${escapeHtml(message)}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { message: "Failed to submit the request" },
      { status: 502 }
    );
  }

  leadAttempts.set(ip, now);

  return NextResponse.json({ message: "Request submitted successfully" });
}
