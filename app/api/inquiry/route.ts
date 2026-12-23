import { NextResponse } from "next/server";
import { contact } from "@/lib/contact";

type InquiryBody = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  details?: string;
  inquiry?: string;
  source?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as InquiryBody;
  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const details = body.details?.trim() ?? "";

  if (!name || !email || !details) {
    return NextResponse.json({ ok: false, error: "Please fill all required fields." }, { status: 400 });
  }

  const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      company: body.company?.trim() || "-",
      phone: body.phone?.trim() || "-",
      inquiry: body.inquiry?.trim() || "-",
      details,
      source: body.source?.trim() || "Contact page",
      _subject: `NDL Logistics inquiry from ${name}`,
      _template: "table",
      _captcha: "false",
    }),
  });

  if (!response.ok) {
    return NextResponse.json({ ok: false, error: "Could not send the message. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
