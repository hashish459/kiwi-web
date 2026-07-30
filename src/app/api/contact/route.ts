import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, phone, email, service, message } = data;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, message)" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toISOString();
    const submissionId = `KW-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const recipientEmail = process.env.CONTACT_EMAIL || "kiwihospitality5@gmail.com";

    const record = {
      submissionId,
      timestamp,
      recipientEmail,
      client: {
        name,
        phone,
        email,
        service,
        message,
      },
    };

    // 1. DEDICATED CLIENT SUBDIRECTORY INSIDE submissions/[client_name_slug]/
    const safeName = (name || "client").replace(/[^a-z0-9]/gi, "_").toLowerCase();
    const clientDir = path.join(process.cwd(), "submissions", safeName);
    if (!fs.existsSync(clientDir)) {
      fs.mkdirSync(clientDir, { recursive: true });
    }

    // Save JSON record
    const jsonPath = path.join(clientDir, `enquiry_${submissionId}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(record, null, 2), "utf8");

    // Save printable HTML receipt
    const htmlPath = path.join(clientDir, `enquiry_${submissionId}.html`);
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Enquiry Receipt - ${submissionId}</title>
  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; padding: 40px; color: #111; max-width: 700px; margin: 0 auto; line-height: 1.6; }
    .header { border-b: 2px solid #d4af37; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 22px; font-weight: bold; color: #111; }
    .sub { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #666; }
    .badge { background: #fdf8e6; border: 1px solid #e6c86e; color: #8a6d1b; font-size: 12px; font-weight: bold; padding: 4px 12px; border-radius: 20px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px; background: #f9f9f9; padding: 20px; border-radius: 12px; }
    .label { font-size: 11px; text-transform: uppercase; color: #666; font-weight: bold; }
    .value { font-size: 15px; font-weight: bold; color: #111; margin-top: 2px; }
    .message-box { background: #fff; border: 1px solid #eee; padding: 20px; border-radius: 12px; margin-top: 20px; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; text-align: center; font-size: 12px; color: #888; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">Kiwi Hospitality & Management</div>
      <div class="sub">Service Pvt. Ltd. · Official Receipt</div>
    </div>
    <div class="badge">Submitted</div>
  </div>

  <div class="grid">
    <div><div class="label">Reference ID</div><div class="value">${submissionId}</div></div>
    <div><div class="label">Date & Time</div><div class="value">${new Date(timestamp).toLocaleString("en-US", { timeZone: "Asia/Kathmandu" })}</div></div>
    <div><div class="label">Client Name</div><div class="value">${name}</div></div>
    <div><div class="label">Phone / Mobile</div><div class="value">${phone || "N/A"}</div></div>
    <div><div class="label">Email Address</div><div class="value">${email}</div></div>
    <div><div class="label">Service Requested</div><div class="value">${service || "General Enquiry"}</div></div>
  </div>

  <div class="message-box">
    <div class="label">Enquiry Message</div>
    <p style="margin-top: 8px; font-size: 14px; white-space: pre-wrap;">${message}</p>
  </div>

  <div class="footer">
    Sent to: <strong>${recipientEmail}</strong> · Kiwi Hospitality & Management Service Pvt. Ltd.<br>
    New Baneshwor-10, Kathmandu, Nepal · Tel: +977 9744620332
  </div>
</body>
</html>`;
    fs.writeFileSync(htmlPath, htmlContent, "utf8");

    // 2. AUTO-SEND EMAIL BEHIND THE SCENES IF SMTP CREDS ARE SET
    let emailSent = false;
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(process.env.SMTP_PORT || "587", 10),
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"Kiwi Hospitality" <${smtpUser}>`,
          to: recipientEmail,
          replyTo: email,
          subject: `New Enquiry [${submissionId}]: ${service} — ${name}`,
          html: htmlContent,
        });

        emailSent = true;
        console.log(`[API /api/contact] Email successfully dispatched behind the scenes via SMTP to ${recipientEmail}`);
      } catch (smtpErr) {
        console.error("[API /api/contact] SMTP auto-send error (submission saved locally):", smtpErr);
      }
    } else {
      console.log(`[API /api/contact] Submission saved to ${clientDir}. Define SMTP_USER & SMTP_PASS in .env to enable automatic SMTP emails.`);
    }

    return NextResponse.json({
      success: true,
      submissionId,
      timestamp,
      recipientEmail,
      emailSent,
      client: record.client,
      clientDirectory: `submissions/${safeName}/`,
    });
  } catch (error: any) {
    console.error("[API /api/contact] Error processing submission:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 }
    );
  }
}
