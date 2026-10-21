import nodemailer from "nodemailer";

const TO = "info.renotechnologies@gmail.com";

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, phone, email, business_type, location, preferred_date, message } = data;
  if (!name || !phone || !email) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  const user = process.env.EMAIL_USER || TO;
  const pass = process.env.EMAIL_PASS;
  if (!pass) {
    console.error("EMAIL_PASS is not set");
    return Response.json({ error: "Email not configured" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  const rows = [
    ["Name", name],
    ["Phone / WhatsApp", phone],
    ["Email", email],
    ["Business type", business_type],
    ["Location", location],
    ["Preferred date", preferred_date],
    ["Message", message],
  ];

  try {
    await transporter.sendMail({
      from: `"Reno Technologies Website" <${user}>`,
      to: TO,
      replyTo: email,
      subject: `New demo request from ${name}`,
      text: rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n"),
      html: `<table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="border:1px solid #ddd"><b>${k}</b></td><td style="border:1px solid #ddd">${esc(v) || "-"}</td></tr>`
        )
        .join("")}</table>`,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Demo mail failed:", err);
    return Response.json({ error: "Failed to send" }, { status: 500 });
  }
}
