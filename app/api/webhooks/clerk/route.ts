import { verifyWebhook } from "@clerk/nextjs/webhooks";
import type { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;
  if (!signingSecret) {
    return new Response("Webhook is not configured", { status: 503 });
  }

  const event = await verifyWebhook(request, { signingSecret }).catch(() => null);
  if (!event) {
    return new Response("Invalid webhook signature", { status: 400 });
  }
  if (event.type !== "user.created") {
    return new Response(null, { status: 204 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return new Response("Email service is not configured", { status: 503 });
  }

  const user = event.data;
  const email = user.email_addresses.find(
    (address) => address.id === user.primary_email_address_id,
  )?.email_address;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `clerk-user-created/${user.id}`,
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || "aCTOr Advisory <onboarding@resend.dev>",
        to: "dustin@actoradvisory.com",
        subject: "New aCTOr Advisory Resources account",
        text: email
          ? `A new Resources account was created.\n\nEmail: ${email}`
          : "A new Resources account was created. View it in Clerk → Production → Users.",
      }),
    });

    if (!response.ok) {
      console.error("Signup notification rejected by Resend:", response.status);
      return new Response("Notification failed", { status: 502 });
    }
  } catch {
    console.error("Signup notification request to Resend failed");
    return new Response("Notification failed", { status: 502 });
  }

  return new Response(null, { status: 204 });
}
