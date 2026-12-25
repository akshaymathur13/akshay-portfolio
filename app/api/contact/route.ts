import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const recipient = process.env.CONTACT_TO_EMAIL ?? "akshaymathur2003@gmail.com";
export const runtime = "nodejs";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const sender = process.env.GMAIL_USER;
  const appPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");

  if (!sender || !appPassword) {
    return NextResponse.json(
      { error: "The contact form is not configured yet. Please email me directly." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const fields = body as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (!name || name.length > 120 || !isValidEmail(email) || email.length > 254 || !message || message.length > 5000) {
    return NextResponse.json(
      { error: "Enter a valid name, email address, and message (up to 5,000 characters)." },
      { status: 400 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: sender,
        pass: appPassword,
      },
    });

    await transporter.sendMail({
      from: `Portfolio Contact <${sender}>`,
      to: recipient,
      replyTo: email,
      subject: `Portfolio contact from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact email request failed", error);
    return NextResponse.json(
      { error: "Your message could not be sent right now. Please try again or email me directly." },
      { status: 502 },
    );
  }
}
