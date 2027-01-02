"use server";

import { google } from "googleapis";
import { Resend } from "resend";
import {
  contactSchema,
  findFoodTour,
  formatPrice,
  getFoodTourTotal,
  timeSlots,
  unsurePriceNote,
  unsureTour,
  type ContactData,
} from "@/lib/contactSchema";
import { contactEmail } from "@/lib/links";

// The choices that depend on the service. Empty when they do not apply.
function getBooking(data: ContactData) {
  const foodTour =
    data.service === "Food Tour" ? findFoodTour(data.tour) : undefined;
  const isUnsure = data.service === "Food Tour" && !foodTour;
  const hasGuests = data.service === "Food Tour" || data.service === "Day Tour";

  const slot =
    "preferred-time" in data ? timeSlots[data["preferred-time"]] : undefined;

  return {
    tour: isUnsure
      ? unsureTour.name
      : (foodTour?.name ?? (data.service === "Day Tour" ? data.tour : "")),
    isUnsure,
    adults: hasGuests ? data.adults : "",
    children: hasGuests ? data.children : "",
    date: "preferred-date" in data ? data["preferred-date"] : "",
    time: slot?.hours ?? "",
    timeWithName: slot ? `${slot.name} ${slot.hours}` : "",
    // Worked out here, never taken from the browser.
    total: foodTour
      ? getFoodTourTotal(foodTour, hasGuests ? data.adults : 0)
      : "",
  } as const;
}

type Booking = ReturnType<typeof getBooking>;

async function saveToSheet(data: ContactData, booking: Booking) {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: "Contacts!A:L",
    valueInputOption: "RAW",
    requestBody: {
      // Matches the sheet's columns. Add new ones at the end.
      values: [
        [
          new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" }),
          data.service,
          data.name,
          data.phone,
          data.email,
          booking.date,
          booking.time,
          data.message,
          booking.tour,
          booking.adults,
          booking.children,
          booking.total,
        ],
      ],
    },
  });
}

// One line per field, without the ones that were left empty.
function toLines(fields: [label: string, value: string | number][]): string {
  return fields
    .filter(([, value]) => value !== "" && value !== 0)
    .map(([label, value]) => `${label}${value}`)
    .join("\n");
}

async function sendEmail(email: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
}) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM!,
    ...email,
  });
  if (error) throw new Error(error.message);
}

function notifySherry(data: ContactData, booking: Booking) {
  const isFoodTour = data.service === "Food Tour";

  return sendEmail({
    to: process.env.CONTACT_TO!,
    replyTo: data.email,
    subject: `New inquiry: ${data.service} (${data.name})`,
    text: toLines([
      ["Service: ", data.service],
      ["Tour: ", booking.tour],
      [isFoodTour ? "Age 5 and over: " : "Adult: ", booking.adults],
      [isFoodTour ? "Under 5 (free): " : "Child: ", booking.children],
      ["Preferred Date: ", booking.date],
      ["Preferred Time: ", booking.timeWithName],
      ["Total: ", booking.total && formatPrice(booking.total)],
      ["Name: ", data.name],
      ["Phone: ", data.phone],
      ["Email: ", data.email],
      ["\n", data.message],
    ]),
  });
}

// Leaves the message out: anyone can enter someone else's address, so the form
// must not pass on free text.
function confirmToGuest(data: ContactData, booking: Booking) {
  const isFoodTour = data.service === "Food Tour";
  const intro = [
    "Thank you for reaching out! I’ve received your request and will get back to you within 48 hours.",
    data.service !== "Questions" && "This is not a final confirmation yet.",
  ]
    .filter(Boolean)
    .join(" ");

  return sendEmail({
    to: data.email,
    replyTo: contactEmail,
    subject: "Thank you for reaching out | Sherry Chang",
    text: [
      `Hi ${data.name},`,
      intro,
      toLines([
        ["Service: ", data.service],
        ["Tour: ", booking.tour],
        [isFoodTour ? "Age 5 and over: " : "Adult: ", booking.adults],
        [isFoodTour ? "Under 5 (free): " : "Child: ", booking.children],
        ["Preferred Date: ", booking.date],
        ["Preferred Time: ", booking.time],
        ["Total: ", booking.total && formatPrice(booking.total)],
        ["", booking.isUnsure ? unsurePriceNote : ""],
        ["Name: ", data.name],
        ["Phone: ", data.phone],
        ["Email: ", data.email],
      ]),
      "Sherry Chang\nwww.sherrychang318.com",
    ].join("\n\n"),
  });
}

function logFailure(step: string, reason: unknown) {
  console.error(
    `❌ ${step}失敗：`,
    reason instanceof Error ? reason.message : reason,
  );
}

export async function sendContact(
  formData: FormData,
): Promise<{ ok: boolean; message: string }> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0].message };
  }

  const data = parsed.data;
  const booking = getBooking(data);

  const [sheet, email] = await Promise.allSettled([
    saveToSheet(data, booking),
    notifySherry(data, booking),
  ]);
  if (sheet.status === "rejected") logFailure("試算表", sheet.reason);
  if (email.status === "rejected") logFailure("通知信", email.reason);

  // Only a request that reached Sherry one way or the other counts as sent.
  if (sheet.status === "rejected" && email.status === "rejected") {
    return { ok: false, message: "Something went wrong. Please try again." };
  }

  try {
    await confirmToGuest(data, booking);
  } catch (error) {
    logFailure("客人確認信", error);
  }

  return { ok: true, message: "" };
}
