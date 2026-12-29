"use server";

import { google } from "googleapis";
import { Resend } from "resend";
import { z } from "zod";

const TIMES = {
  morning: "11:00-14:00",
  afternoon: "14:00-17:00",
  evening: "17:00-20:00",
} as const;

const schema = z.object({
  service: z.enum(["Food Tour", "Day Tour", "Healing"], {
    message: "Please select a service.",
  }),
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  phone: z.string().trim().min(6, "Please enter a valid phone number.").max(30),
  email: z.string().trim().email("Please enter a valid email."),
  "preferred-date": z.string().trim().min(1, "Please select a date."),
  "preferred-time": z.enum(["morning", "afternoon", "evening"], {
    message: "Please select a time.",
  }),
  message: z.string().trim().max(2000).default(""),
});

export async function sendContact(
  formData: FormData,
): Promise<{ ok: boolean; message: string }> {
  console.log("📨 收到表單送出");

  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    console.log("❌ 欄位檢查失敗：", parsed.error.issues[0].message);
    return { ok: false, message: parsed.error.issues[0].message };
  }

  const d = parsed.data;
  const date = d["preferred-date"];
  const time = TIMES[d["preferred-time"]];

  const saveToSheet = async () => {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });

    const res = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Contacts!A:H",
      valueInputOption: "RAW",
      requestBody: {
        values: [
          [
            new Date().toLocaleString("zh-TW", { timeZone: "Asia/Taipei" }),
            d.service,
            d.name,
            d.phone,
            d.email,
            date,
            time,
            d.message,
          ],
        ],
      },
    });

    console.log("✅ 試算表寫入位置：", res.data.updates?.updatedRange);
    console.log("✅ 試算表編號：", process.env.GOOGLE_SHEET_ID);
  };

  const sendEmail = async () => {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM!,
      to: process.env.CONTACT_TO!,
      replyTo: d.email,
      subject: `新詢問：${d.service}（${d.name}）`,
      text: [
        `服務：${d.service}`,
        `姓名：${d.name}`,
        `電話：${d.phone}`,
        `信箱：${d.email}`,
        `日期：${date}`,
        `時段：${time}`,
        "",
        d.message,
      ].join("\n"),
    });
    if (error) throw new Error(error.message);
    console.log("✅ 信件已寄出");
  };

  const results = await Promise.allSettled([saveToSheet(), sendEmail()]);
  const labels = ["試算表", "寄信"];
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.log(`❌ ${labels[i]}失敗：`, r.reason?.message ?? r.reason);
    }
  });

  if (results.every((r) => r.status === "rejected")) {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  return { ok: true, message: "" };
}