import { NextResponse } from "next/server";

import { insertLead, type LeadRecord } from "@/lib/db";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9()\-\s]{4,32}$/;
const COUNTRY_PATTERN = /^[A-Za-z][A-Za-z\s]+ \+[0-9]{1,4}$/;
const ALLOWED_IM_TYPES = new Set([
  "WhatsApp",
  "WeChat",
  "Telegram",
  "Line",
  "Other",
]);

type LeadPayload = Partial<Record<keyof LeadRecord, unknown>>;

export async function POST(request: Request) {
  const isJsonRequest = request.headers
    .get("content-type")
    ?.includes("application/json");
  let body: LeadPayload;

  try {
    body = isJsonRequest
      ? ((await request.json()) as LeadPayload)
      : Object.fromEntries(await request.formData());
  } catch {
    return respondWithError(request, "Invalid request format.", 400, isJsonRequest);
  }

  const lead = normalizeLead(body);
  const error = validateLead(lead);

  if (error) {
    return respondWithError(request, error, 400, isJsonRequest);
  }

  try {
    await insertLead(lead);
    if (!isJsonRequest) {
      return NextResponse.redirect(new URL("/success", request.url), 303);
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to insert lead", error);
    return respondWithError(
      request,
      "We could not save your details. Please contact our on-site team.",
      500,
      isJsonRequest,
    );
  }
}

function respondWithError(
  request: Request,
  message: string,
  status: number,
  asJson = false,
) {
  if (asJson) {
    return NextResponse.json({ error: message }, { status });
  }

  if (status >= 500) {
    return NextResponse.redirect(new URL("/?error=save_failed", request.url), 303);
  }

  return new Response(message, {
    status,
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}

function normalizeLead(body: LeadPayload): LeadRecord {
  return {
    email: readText(body.email).toLowerCase(),
    name: readText(body.name),
    company: readText(body.company),
    phoneCountry: readText(body.phoneCountry),
    phoneNumber: readText(body.phoneNumber),
    imType: readText(body.imType),
    imContact: readText(body.imContact),
  };
}

function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function validateLead(lead: LeadRecord) {
  if (!lead.name || lead.name.length > 80) {
    return "Please enter your name.";
  }

  if (!lead.company || lead.company.length > 120) {
    return "Please enter your company name.";
  }

  if (!EMAIL_PATTERN.test(lead.email) || lead.email.length > 160) {
    return "Please enter a valid email address.";
  }

  if (!COUNTRY_PATTERN.test(lead.phoneCountry)) {
    return "Please select a country or region code.";
  }

  if (!PHONE_PATTERN.test(lead.phoneNumber)) {
    return "Please enter a valid mobile number.";
  }

  if (!ALLOWED_IM_TYPES.has(lead.imType)) {
    return "Please select a valid IM type.";
  }

  if (lead.imContact.length > 120) {
    return "Please keep your WhatsApp or other IM contact under 120 characters.";
  }

  return null;
}
