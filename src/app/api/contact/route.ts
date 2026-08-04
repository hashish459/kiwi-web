import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import nodemailer from "nodemailer";

// --- IN-MEMORY RATE LIMITER (DoS / Spam Protection) ---
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.expiresAt) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (record.count >= MAX_REQUESTS_PER_WINDOW) {
    return false;
  }

  record.count += 1;
  return true;
}

// --- INPUT SANITIZATION (XSS & HTML Injection Defense) ---
function sanitizeInput(str: string): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;")
    .trim();
}

export async function POST(request: Request) {
  try {
    // 1. IP & Rate Limiting Check
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "127.0.0.1";
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many submission attempts. Please wait a minute before trying again." },
        { status: 429 }
      );
    }

    // 2. Parse & Validate Payload
    const data = await request.json();
    const name = sanitizeInput(data.name || "");
    const phone = sanitizeInput(data.phone || "");
    const email = sanitizeInput(data.email || "");
    const service = sanitizeInput(data.service || "");
    const message = sanitizeInput(data.message || "");

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, message)" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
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

    // 3. DIRECTORY TRAVERSAL SANITIZATION & LOCAL STORAGE
    // Strictly sanitize client folder name to prevent path traversal attacks (e.g., ../../)
    const safeName = name
      .toLowerCase()
      .replace(/[^a-z0-9_-]/gi, "_")
      .replace(/_+/g, "_")
      .substring(0, 40) || "client";

    const baseSubmissionsDir = path.join(process.cwd(), "submissions");
    const clientDir = path.join(baseSubmissionsDir, safeName);

    // Verify resolving path remains inside baseSubmissionsDir (Directory Traversal Integrity check)
    if (!clientDir.startsWith(baseSubmissionsDir)) {
      return NextResponse.json({ error: "Invalid client name format" }, { status: 400 });
    }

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

    // 4. AUTO-SEND EMAIL BEHIND THE SCENES IF SMTP CREDS ARE SET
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
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
