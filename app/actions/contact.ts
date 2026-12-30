"use server";

import { z } from "zod";
import { Resend } from "resend";
import { google } from "googleapis";

const schema = z.object({
  service: z.string().min(1, "Please select a service."),
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(30),
  email: z.string().trim().email("Please enter a valid email."),
  "preferred-date": z.string().default(""),
  "preferred-time": z.string().default(""),
  message: z.string().max(2000).default(""),
});

export async function sendContact(formData: FormData) {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0].message };
  }
  const d = parsed.data;

  // 一、寫入試算表
  try {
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
      range: "Contacts!A:H",
      valueInputOption: "RAW", // 避免使用者輸入的內容被當成公式
      requestBody: {
        values: [[
          new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" }),
          d.service,
          d.name,
          d.phone,
          d.email,
          d["preferred-date"],
          d["preferred-time"],
          d.message,
        ]],
      },
    });
  } catch (err) {
    console.error("Sheets error:", err);
    return { ok: false, error: "Something went wrong. Please try again." };
  }

  // 二、寄通知信（資料已存好，寄信失敗只記錄，避免客人重複送出）
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM!,
    to: process.env.CONTACT_TO!,
    replyTo: d.email, // 直接按「回覆」就能回給客人
    subject: `New inquiry: ${d.service} - ${d.name}`,
    text: [
      `Service: ${d.service}`,
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Email: ${d.email}`,
      `Date: ${d["preferred-date"]}`,
      `Time: ${d["preferred-time"]}`,
      `Message: ${d.message}`,
    ].join("\n"),
  });
  if (error) console.error("Resend error:", error);

  return { ok: true, error: "" };
}