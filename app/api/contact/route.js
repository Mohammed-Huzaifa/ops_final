import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      name,
      lastName,
      email,
      company,
      message,
      interest,
      country,
      recaptchaToken,
    } = body;

    // Validate required fields
    if (!name || !lastName || !email || !company || !message || !country) {
      return NextResponse.json(
        { error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate reCAPTCHA token
    if (!recaptchaToken) {
      return NextResponse.json(
        { error: "reCAPTCHA verification required" },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA with Google
    const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;
    if (!RECAPTCHA_SECRET_KEY) {
      console.error("reCAPTCHA secret key missing");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    const recaptchaVerifyUrl = `https://www.google.com/recaptcha/api/siteverify`;
    const recaptchaFormData = new URLSearchParams();
    recaptchaFormData.append("secret", RECAPTCHA_SECRET_KEY);
    recaptchaFormData.append("response", recaptchaToken);

    const recaptchaResponse = await fetch(recaptchaVerifyUrl, {
      method: "POST",
      body: recaptchaFormData,
    });

    const recaptchaResult = await recaptchaResponse.json();

    if (!recaptchaResult.success) {
      console.error("reCAPTCHA verification failed:", recaptchaResult);
      return NextResponse.json(
        { error: "reCAPTCHA verification failed. Please try again." },
        { status: 400 }
      );
    }

    // Get Mailgun credentials from environment variables
    const MAILGUN_API_KEY = process.env.MAILGUN_API_KEY;
    const MAILGUN_DOMAIN = process.env.MAILGUN_DOMAIN;
    const MAILGUN_FROM_EMAIL = process.env.MAILGUN_FROM_EMAIL;
    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "info@opsguru.io";

    if (!MAILGUN_API_KEY || !MAILGUN_DOMAIN || !MAILGUN_FROM_EMAIL) {
      console.error("Mailgun configuration missing");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Prepare email content
    const emailSubject = `New Contact Form Submission from ${name} ${lastName}`;
    const emailText = `
New contact form submission:

Name: ${name} ${lastName}
Email: ${email}
Company: ${company}
Country: ${country}
Interest: ${interest || "Not specified"}

Message:
${message}
    `.trim();

    const emailHtml = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${name} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Company:</strong> ${company}</p>
      <p><strong>Country:</strong> ${country}</p>
      <p><strong>Interest:</strong> ${interest || "Not specified"}</p>
      <h3>Message:</h3>
      <p>${message.replace(/\n/g, "<br>")}</p>
    `;

    // Create form data for Mailgun API
    const formData = new URLSearchParams();
    formData.append("from", MAILGUN_FROM_EMAIL);
    formData.append("to", CONTACT_EMAIL);
    formData.append("subject", emailSubject);
    formData.append("text", emailText);
    formData.append("html", emailHtml);
    formData.append("h:Reply-To", email);

    // Send email via Mailgun API
    const mailgunResponse = await fetch(
      `https://api.mailgun.net/v3/${MAILGUN_DOMAIN}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(
            `api:${MAILGUN_API_KEY}`
          ).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      }
    );

    if (!mailgunResponse.ok) {
      const errorText = await mailgunResponse.text();
      console.error("Mailgun API error:", errorText);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    const mailgunData = await mailgunResponse.json();

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
