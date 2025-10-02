"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function ContactModal({ isOpen, onClose, contactData }) {
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
    interest: "",
  });
  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const recaptchaRef = useRef(null);

  // Optional media (Contentful Asset) — try multiple shapes
  const mediaAsset = contactData?.fields?.media || contactData?.media || null;
  const mediaUrlRaw =
    mediaAsset?.fields?.file?.url ||
    contactData?.fields?.file?.url ||
    contactData?.file?.url ||
    null;
  const mediaUrl = mediaUrlRaw
    ? mediaUrlRaw.startsWith("http")
      ? mediaUrlRaw
      : `https:${mediaUrlRaw}`
    : null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Custom required field validation
    const newErrors = {};
    if (!formData.name.trim())
      newErrors.name = "Please complete this required field.";
    if (!formData.lastName.trim())
      newErrors.lastName = "Please complete this required field.";
    if (!formData.email.trim())
      newErrors.email = "Please complete this required field.";
    if (!formData.company.trim())
      newErrors.company = "Please complete this required field.";
    if (!formData.message.trim())
      newErrors.message = "Please complete this required field.";

    // Validate reCAPTCHA
    if (!recaptchaToken) {
      newErrors.recaptcha = "Please complete the reCAPTCHA verification.";
    }

    // If there are errors, stop submit
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          recaptchaToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setSubmitMessage(
        "Thank you for your message. We will get back to you soon!"
      );
      setIsSuccess(true);
      setFormData({
        name: "",
        lastName: "",
        email: "",
        company: "",
        message: "",
        interest: "",
      });
      setRecaptchaToken("");

      // Reset reCAPTCHA
      if (window.grecaptcha && recaptchaRef.current) {
        window.grecaptcha.reset(recaptchaRef.current);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitMessage("An error occurred. Please try again.");

      // Reset reCAPTCHA on error
      setRecaptchaToken("");
      if (window.grecaptcha && recaptchaRef.current) {
        window.grecaptcha.reset(recaptchaRef.current);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearState = () => {
    setErrors({});
    setFormData({
      name: "",
      lastName: "",
      email: "",
      company: "",
      message: "",
      interest: "",
    });
    setRecaptchaToken("");
    if (window.grecaptcha && recaptchaRef.current) {
      window.grecaptcha.reset(recaptchaRef.current);
    }
  };

  useEffect(() => {
    setErrors({});
  }, [onClose]);

  // Reset success state when modal closes/opens
  useEffect(() => {
    if (!isOpen) {
      setIsSuccess(false);
      setSubmitMessage("");
    }
  }, [isOpen]);

  // Load reCAPTCHA script
  useEffect(() => {
    if (isOpen) {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      // Setup callback for reCAPTCHA
      window.onRecaptchaSuccess = (token) => {
        setRecaptchaToken(token);
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.recaptcha;
          return newErrors;
        });
      };

      return () => {
        // Clean up reCAPTCHA widget
        if (recaptchaRef.current && window.grecaptcha) {
          try {
            window.grecaptcha.reset(recaptchaRef.current);
          } catch (e) {
            console.warn('Error resetting reCAPTCHA:', e);
          }
        }
        
        // Clean up script
        const scriptElement = document.querySelector('script[src="https://www.google.com/recaptcha/api.js"]');
        if (scriptElement) {
          scriptElement.remove();
        }
        
        // Reset ref
        recaptchaRef.current = null;
      };
    }
  }, [isOpen]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
          .group:hover .hover-gradient {
            opacity: 0.3 !important;
          }
        `
      }} />
      <div
        className={`fixed inset-0 z-[9999] flex justify-center items-end transition-transform duration-500 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        } ${!isOpen ? "pointer-events-none" : ""}`}
        style={{ visibility: isOpen ? "visible" : "hidden" }}
      >
        {/* Transparent background overlay for clicking outside to close */}
        <div
          className="absolute inset-0 bg-transparent"
          onClick={() => {
            clearState();
            onClose();
          }}
        />

        {/* Modal content with backdrop blur */}
        <div className="w-full rounded-t-[32px] overflow-hidden relative max-h-[calc(100vh-85px)] md:max-h-[calc(100vh-100px)] xl:max-h-[calc(100vh-110px)] overflow-y-auto bg-[#0A0A0A]/30 backdrop-blur-lg">
        <div className="relative z-10 flex w-screen h-full mx-auto">
          <div className="w-full h-full rounded-t-[32px]">
            <div
              className="w-full h-full rounded-t-[32px] flex items-start md:items-center justify-center px-4 sm:px-8 md:px-12 py-6 md:py-4"
              style={{
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderBottom: "none",
                boxSizing: "border-box",
              }}
            >
                  {!isSuccess ? (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col items-center w-full max-w-[750px]"
                  >
                    <button
                      onClick={() => {
                        clearState();
                        onClose();
                      }}
                      className="absolute top-6 right-8 sm:top-10 md:top-16 md:right-12 hover:opacity-70 transition-opacity z-20 cursor-pointer"
                    >
                      <img
                        src="/assets/images/close-icon-og.svg"
                        alt="Close"
                        className="w-4 h-4 md:w-6 md:h-6"
                      />
                    </button>
                    <h2
                      className="w-full text-[22px] sm:text-[28px] md:text-[52px] font-light text-center leading-[28px] sm:leading-[36px] md:leading-[64px] mb-2 sm:mb-3 md:mb-4 text-white"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {contactData?.fields?.contactUsHeading || "Contact Us"}
                    </h2>

                    <div className="w-full flex flex-col md:flex-row md:items-center md:space-x-[28px] space-y-1.5 md:space-y-0 mb-2 sm:mb-3 md:mb-5">
                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="name"
                          className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {contactData?.fields?.firstName || "First Name *"}
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.name && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="lastName"
                          className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {contactData?.fields?.lastName || "Last Name *"}
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.lastName && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="w-full flex flex-col md:flex-row md:items-center md:space-x-[28px] space-y-1.5 md:space-y-0 mb-2 sm:mb-3 md:mb-5">
                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="email"
                          className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {contactData?.fields?.email || "Email *"}
                        </label>
                        <input
                          type="text"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.email && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="company"
                          className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {contactData?.fields?.company || "Company *"}
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.company && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="w-full relative mb-2 sm:mb-3 md:mb-5">
                      <label
                        htmlFor="interest"
                        className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {contactData?.fields?.interestedIn || "I'm interested in *"}
                      </label>

                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black border-b sm:border-b-2 border-white focus:outline-none bg-white rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        <option value="">Select an option...</option>
                        <option value="Data Modernization">Data Modernization</option>
                        <option value="Migrations via Modernization">Migrations via Modernization</option>
                        <option value="Managed Cloud Operations">Managed Cloud Operations</option>
                        <option value="Cloud Native Development">Cloud Native Development</option>
                        <option value="GenAI and Agentic AI Solutions">GenAI and Agentic AI Solutions</option>
                      </select>
                    </div>

                    <div className="relative w-full mb-2.5 sm:mb-3.5 md:mb-5">
                      <label
                        htmlFor="message"
                        className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {contactData?.fields?.message || "Message *"}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-[10px] py-[5px] sm:py-[6px] md:py-[8px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black bg-white border-b sm:border-b-2 border-white focus:outline-none resize-none rounded-[4px] h-[52px] sm:h-[60px] md:h-[100px]"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      />
                      {errors.message && (
                        <p className="absolute text-[12px] text-[#217598] mt-1">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div
                      className="mb-3 sm:mb-4 md:mb-6 text-[9px] sm:text-[9px] md:text-[10px] text-white text-center"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                      dangerouslySetInnerHTML={{
                        __html: contactData?.fields?.description?.includes(
                          "Privacy Policy"
                        )
                          ? contactData.fields.description.replace(
                              /Privacy Policy/g,
                              '<a href="/privacy-policy" class="underline ">Privacy Policy</a>'
                            )
                          : `${
                              contactData?.fields?.description || "By submitting your information, you agree to receive emails from OpsGuru. You may unsubscribe from these communications at any time. For more information, please review our Privacy Policy."
                            }<br /><a href="/privacy-policy" class="underline ">Privacy Policy</a>`,
                      }}
                    />

                    <div className="flex flex-col items-center mb-3 sm:mb-4 md:mb-5">
                      <div
                        className="g-recaptcha"
                        data-sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
                        data-callback="onRecaptchaSuccess"
                        ref={(el) => {
                          if (el && !recaptchaRef.current && window.grecaptcha) {
                            try {
                              // Clear any existing content in the element
                              el.innerHTML = '';
                              recaptchaRef.current = window.grecaptcha.render(el, {
                                sitekey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
                                callback: window.onRecaptchaSuccess,
                              });
                            } catch (e) {
                              console.warn('Error rendering reCAPTCHA:', e);
                            }
                          }
                        }}
                      />
                      {errors.recaptcha && (
                        <p className="text-[12px] text-[#217598] mt-2">
                          {errors.recaptcha}
                        </p>
                      )}
                    </div>

                    <div className="relative w-[180px] sm:w-[200px] md:w-[250px] h-[40px] sm:h-[45px] md:h-[50px]">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative inline-flex items-center justify-center w-full h-full rounded-[32px] transition-[transform,opacity] hover:opacity-150 active:scale-95 bg-transparent overflow-hidden"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {/* Gradient border overlay */}
                        <div
                          className="absolute inset-0 rounded-[32px] pointer-events-none"
                          style={{
                            background: 'linear-gradient(131deg, transparent 0%, #F2F2F2 12.85%, #818181 42.87%, transparent 100%)',
                            padding: '1px',
                            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            maskComposite: 'xor',
                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            WebkitMaskComposite: 'xor',
                            zIndex: 2
                          }}
                        />
                        
                        {/* Inner shadow overlay */}
                        <div
                          className="absolute inset-0 rounded-[32px] pointer-events-none"
                          style={{
                            boxShadow: 'inset 0 2px 8px rgba(255, 255, 255, 0.2)',
                            zIndex: 3
                          }}
                        />
                        
                        {/* Hover gradient overlay */}
                        <div
                          className="absolute inset-0 rounded-[32px] pointer-events-none hover-gradient"
                          style={{
                            background: "linear-gradient(-45deg, #CBDDE6 0%, #217598 50%, #CBDDE6 100%)",
                            zIndex: 1,
                            opacity: 0,
                            transition: 'opacity 0.3s ease'
                          }}
                        />
                        
                        <span className="relative z-10 text-white tracking-[1px] text-[12px] sm:text-[14px] md:text-[16px]">
                          {isSubmitting
                            ? "Sending..."
                            : contactData?.fields?.button || "SUBMIT"}
                        </span>
                      </button>
                    </div>

                    {submitMessage && (
                      <div
                        className={`p-4 rounded-md ${
                          submitMessage.includes("error")
                            ? "bg-red-50 text-red-800"
                            : "bg-green-50 text-green-800"
                        }`}
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {submitMessage}
                      </div>
                    )}
                  </form>
                  ) : (
                    <div className="flex flex-col items-center w-full max-w-[780px] px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24">
                      <button
                        onClick={() => {
                          clearState();
                          onClose();
                        }}
                        className="absolute top-6 right-8 sm:top-10 md:top-16 md:right-12 hover:opacity-70 transition-opacity z-20 cursor-pointer"
                      >
                        <img
                          src="/assets/images/close-icon-og.svg"
                          alt="Close"
                          className="w-4 h-4 md:w-6 md:h-6"
                        />
                      </button>
                      {mediaUrl ? (
                        <img
                          src={mediaUrl}
                          alt={contactData?.fields?.title || "Success"}
                          className="w-full max-w-[600px] h-auto object-contain mb-6"
                          loading="lazy"
                          style={{
                            filter: 'brightness(1.6) contrast(1.2) saturate(0.9) hue-rotate(5deg)'
                          }}
                        />
                      ) : null}
                      <p
                        className="text-white text-[18px] md:text-[22px] leading-[26px] md:leading-[32px] text-center mt-2"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {submitMessage || "Thank you for your message. We will get back to you soon!"}
                      </p>
                    </div>
                  )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
