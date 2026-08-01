import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const data = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Global Visa Connect" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFY_EMAIL_TO,
      replyTo: data.email,
      subject: `New application: ${data.fullName || "Unnamed student"}`,
      text: [
        `New application received (ID: ${data.id})`,
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `WhatsApp: ${data.whatsapp || "-"}`,
        `Country ID: ${data.countryId}`,
        `University ID: ${data.universityId || "-"}`,
        `Program interest: ${data.programInterest || "-"}`,
        `Message: ${data.message || "-"}`,
      ].join("\n"),
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to send application email:", err);
    // Application is already saved to Firestore by the client at this point,
    // so we return 200 to avoid confusing the student — the team should
    // also check the admin dashboard, not only email.
    return Response.json({ ok: false, error: "email_failed" }, { status: 200 });
  }
}
