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

    // Check if reCAPTCHA is disabled for development
    const isRecaptchaDisabled = process.env.DISABLE_RECAPTCHA === 'true';

    // Validate reCAPTCHA token (skip if disabled)
    if (!isRecaptchaDisabled) {
      if (!recaptchaToken) {
        return NextResponse.json(
          { error: "reCAPTCHA verification required" },
          { status: 400 }
        );
      }

      // Verify reCAPTCHA with Google
      const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY;
      if (!RECAPTCHA_SECRET_KEY) {
        console.error("reCAPTCHA secret key missing - ensure RECAPTCHA_SECRET_KEY is set in environment variables");
        return NextResponse.json(
          { error: "Server configuration error - reCAPTCHA" },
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
    } else {
      console.log("reCAPTCHA disabled for development");
    }

    // Get HubSpot credentials from environment variables
    const HUBSPOT_PORTAL_ID = process.env.HUBSPOT_PORTAL_ID;
    const HUBSPOT_FORM_GUID = process.env.HUBSPOT_FORM_GUID;

    if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_GUID) {
      console.error("HubSpot configuration missing:", {
        HUBSPOT_PORTAL_ID: HUBSPOT_PORTAL_ID ? "present" : "missing",
        HUBSPOT_FORM_GUID: HUBSPOT_FORM_GUID ? "present" : "missing",
        env_keys: Object.keys(process.env).filter(key => key.includes('HUBSPOT'))
      });
      return NextResponse.json(
        { error: "Server configuration error - HubSpot" },
        { status: 500 }
      );
    }

    // Prepare data for HubSpot Form submission
    const hubspotFormData = {
      fields: [
        { name: "firstname", value: name },
        { name: "lastname", value: lastName },
        { name: "email", value: email },
        { name: "company", value: company },
        { name: "message", value: message },
        { name: "country", value: country },
        { name: "interest", value: interest || "" }
      ],
      context: {
        pageUri: request.headers.get("referer") || "https://opsguru.io",
        pageName: "Contact Form"
      }
    };

    // Submit to HubSpot Forms API
    const hubspotResponse = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_GUID}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(hubspotFormData),
      }
    );

    if (!hubspotResponse.ok) {
      const errorText = await hubspotResponse.text();
      console.error("HubSpot API error:", errorText);
      return NextResponse.json(
        { error: "Failed to submit form" },
        { status: 500 }
      );
    }

    await hubspotResponse.json();

    return NextResponse.json(
      { success: true, message: "Form submitted successfully" },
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
