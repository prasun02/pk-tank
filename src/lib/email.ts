import nodemailer from "nodemailer";

export interface EmailNotificationResult {
  status: "sent" | "not_configured" | "failed";
  detail?: string;
}

export async function sendInquiryEmailNotification(params: {
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<EmailNotificationResult> {
  const provider = (process.env.EMAIL_PROVIDER || "none").toLowerCase();
  const notifyTo = process.env.INQUIRY_NOTIFY_TO?.trim();
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() || "no-reply@pk-tank.com";

  if (provider === "none" || !notifyTo) {
    return {
      status: "not_configured",
      detail: "Email delivery is not configured in environment variables.",
    };
  }

  if (provider === "resend") {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return {
        status: "not_configured",
        detail: "RESEND_API_KEY is missing.",
      };
    }

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [notifyTo],
          reply_to: params.replyTo,
          subject: params.subject,
          text: params.text,
        }),
      });
      if (!response.ok) {
        return {
          status: "failed",
          detail: `Resend responded with HTTP ${response.status}`,
        };
      }
      return { status: "sent" };
    } catch {
      return { status: "failed", detail: "Resend request failed." };
    }
  }

  if (provider === "smtp") {
    const host = process.env.SMTP_HOST?.trim();
    const port = Number(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.trim();
    if (!host || !user || !pass) {
      return {
        status: "not_configured",
        detail: "SMTP credentials are incomplete.",
      };
    }

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: process.env.SMTP_SECURE === "true",
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 10000,
        auth: { user, pass },
      });
      await transporter.sendMail({
        from: fromEmail,
        to: notifyTo,
        replyTo: params.replyTo,
        subject: params.subject,
        text: params.text,
      });
      return { status: "sent" };
    } catch {
      return { status: "failed", detail: "SMTP send failed." };
    }
  }

  return { status: "not_configured" };
}
