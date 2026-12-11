import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const topicLabel: Record<string, string> = {
  recruiting: "Recrutement / stage",
  partnership: "Partenariat / sponsoring",
  other: "Autre projet",
};

/**
 * Optional Formspree proxy. When FORMSPREE_ID is not set, the client posts
 * directly to FormSubmit (browser IP) because FormSubmit blocks many serverless IPs.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const formspreeId = process.env.FORMSPREE_ID || process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formspreeId) {
      return NextResponse.json({ ok: false, useClientProvider: true }, { status: 200 });
    }

    const { name, email, topic, message } = parsed.data;
    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        topic,
        message,
        _replyto: email,
        _subject: `Portfolio [${topicLabel[topic] ?? topic}] — ${name}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[contact] Formspree error", res.status, detail);
      return NextResponse.json({ error: "Formspree error" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, provider: "formspree" });
  } catch (error) {
    console.error("[contact] Server error", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
