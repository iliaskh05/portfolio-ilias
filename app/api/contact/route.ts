import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/content/data";

const topicLabel: Record<string, string> = {
  recruiting: "Recrutement / stage",
  partnership: "Partenariat / sponsoring",
  other: "Autre projet",
};

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const { name, email, topic, message } = parsed.data;
    const subject = `Portfolio [${topicLabel[topic] ?? topic}] — ${name}`;
    const formspreeId = process.env.FORMSPREE_ID || process.env.NEXT_PUBLIC_FORMSPREE_ID;

    // Prefer Formspree when configured; otherwise FormSubmit delivers to site.email.
    if (formspreeId) {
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
          _subject: subject,
        }),
      });

      if (!res.ok) {
        const detail = await res.text().catch(() => "");
        console.error("[contact] Formspree error", res.status, detail);
        return NextResponse.json({ error: "Formspree error" }, { status: 502 });
      }

      return NextResponse.json({ ok: true, provider: "formspree" });
    }

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        topic: topicLabel[topic] ?? topic,
        message,
        _subject: subject,
        _replyto: email,
        _template: "table",
        _captcha: "false",
        _honey: "",
      }),
    });

    const json = (await res.json().catch(() => ({}))) as {
      success?: string | boolean;
      message?: string;
      error?: string;
    };

    if (!res.ok) {
      console.error("[contact] FormSubmit error", res.status, json);
      return NextResponse.json(
        { error: json.message || json.error || "Email provider error" },
        { status: 502 }
      );
    }

    const raw = `${json.success ?? ""} ${json.message ?? ""}`.toLowerCase();
    const needsActivation =
      raw.includes("confirm") || raw.includes("activate") || raw.includes("activation");

    return NextResponse.json({
      ok: true,
      provider: "formsubmit",
      needsActivation,
      message: json.message ?? null,
    });
  } catch (error) {
    console.error("[contact] Server error", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
