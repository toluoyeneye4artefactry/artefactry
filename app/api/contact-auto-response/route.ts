import { NextResponse } from "next/server";
import { Resend } from "resend";
import { ContactAutoResponse } from "@/emails/contact-auto-response";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: Request) {
  const { to, name } = await req.json();

  await resend.emails.send({
    from: "The Artefact Registry <hello@artefactry.com>",
    to,
    subject: "We've received your message",
    react: ContactAutoResponse({ name }),
  });

  return NextResponse.json({ status: "ok" });
}
