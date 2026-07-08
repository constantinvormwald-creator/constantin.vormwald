"use server";

import { redirect } from "next/navigation";

import { saveContactMessage } from "@/lib/db/contact";
import { saveRegistration } from "@/lib/db/registrations";

function formString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function safeReturnTo(value: string) {
  return value.startsWith("/") ? value : "/de";
}

export async function registerForEvent(formData: FormData) {
  const eventId = formString(formData, "eventId");
  const name = formString(formData, "name");
  const email = formString(formData, "email");
  const message = formString(formData, "message");
  const returnTo = safeReturnTo(formString(formData, "returnTo"));

  if (!eventId || !name || !email) {
    redirect(`${returnTo}?registration=missing#${eventId || "registration"}`);
  }

  await saveRegistration({
    eventId,
    name,
    email,
    message: message || undefined
  });

  redirect(`${returnTo}?registration=received#${eventId}`);
}

export async function sendContact(formData: FormData) {
  const name = formString(formData, "name");
  const email = formString(formData, "email");
  const message = formString(formData, "message");
  const returnTo = safeReturnTo(formString(formData, "returnTo"));

  if (!name || !email || !message) {
    redirect(`${returnTo}?contact=missing#contact-form`);
  }

  await saveContactMessage({
    name,
    email,
    message
  });

  redirect(`${returnTo}?contact=received#contact-form`);
}
