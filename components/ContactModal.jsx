"use client";

import { useEffect, useState } from "react";
import { useContentful } from "../lib/ContentfulContext";
import Image from "next/image";
import { GlassCard } from "@developer-hub/liquid-glass";

export default function ContactModal({ locale, isOpen, onClose, contactData }) {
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

    // If there are errors, stop submit
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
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
    } catch (error) {
      setSubmitMessage("An error occurred. Please try again.");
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

  return (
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

      {/* Modal content with glass backdrop */}
      <div className="w-full bg-transparent rounded-t-[32px] overflow-hidden relative max-h-[calc(100vh-85px)] md:max-h-[calc(100vh-100px)] xl:max-h-[calc(100vh-110px)] overflow-y-auto">
        {/* Glass backdrop layer - moves with the modal */}
        <div
          className="absolute inset-0 w-full h-full rounded-t-[32px]"
          style={{
            // backdropFilter: "blur(4px) saturate(180%)",
            // WebkitBackdropFilter: "blur(4px) saturate(180%)",
            background: "rgba(255, 255, 255, 0.05)",
            boxShadow: "0px 14px 50px 30px rgba(0, 0, 0, 0.15)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderBottom: "none",
          }}
        />

        {/* Content layer */}
        <GlassCard
          // blurAmount={4}
          displacementScale={80}
          // cornerRadius={32}
          padding="0px 0px"
          className="w-full h-full rounded-t-[32px]"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.8)",
          }}
          children={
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
                      {contactData?.fields?.heading || "Contact Us"}
                    </h2>

                    <div className="w-full flex flex-col md:flex-row md:items-center md:space-x-[28px] space-y-1.5 md:space-y-0 mb-2 sm:mb-3 md:mb-5">
                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="name"
                          className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        >
                          {contactData?.fields?.firstName || "First Name"}
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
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
                          {contactData?.fields?.lastName || "Last Name"}
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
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
                          {contactData?.fields?.email || "Email"}
                        </label>
                        <input
                          type="text"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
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
                          {contactData?.fields?.company || "Company"}
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black bg-white border-b sm:border-b-2 border-white focus:outline-none rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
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
                        {contactData?.fields?.interestedIn ||
                          "What are you interested in?"}
                      </label>

                      <input
                        type="text"
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black border-b sm:border-b-2 border-white focus:outline-none bg-white rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      />
                    </div>

                    <div className="relative w-full mb-2.5 sm:mb-3.5 md:mb-5">
                      <label
                        htmlFor="message"
                        className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        {contactData?.fields?.message || "Message"}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        className="w-full px-[10px] py-[5px] sm:py-[6px] md:py-[8px] text-[13px] sm:text-[14px] md:text-[16px] font-semibold text-black bg-white border-b sm:border-b-2 border-white focus:outline-none resize-none rounded-[4px] h-[52px] sm:h-[60px] md:h-[100px]"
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
                              contactData?.fields?.description || ""
                            }<br /><a href="/privacy-policy" class="underline ">Privacy Policy</a>`,
                      }}
                    />

                    <div className="relative w-[180px] sm:w-[200px] md:w-[250px] h-[40px] sm:h-[45px] md:h-[50px]">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group flex items-center font-light justify-center gap-x-4 w-full h-full text-[12px] sm:text-[14px] md:text-[16px] leading-[36px] sm:leading-[40px] md:leading-[46px] text-white rounded-[62px] transition-transform disabled:bg-blue-400 relative overflow-hidden bg-transparent border border-white/30 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                        style={{
                          fontFamily: "TestSohne, sans-serif",
                          background: "transparent",
                          boxShadow: `
                      0px 4px 8px rgba(0, 0, 0, 0.03), 
                      inset 5px 5px 8px rgba(0, 0, 0, 0.05),
                      0 8px 32px rgba(0, 0, 0, 0.1),
                      inset 0 1px 0 rgba(255, 255, 255, 0.3),
                      inset 0 -1px 0 rgba(0, 0, 0, 0.1),
                      inset 4px 4px 8px rgba(255, 255, 255, 0.1),
                      inset -4px -4px 8px rgba(255, 255, 255, 0.1)
                    `,
                          filter: "brightness(0.98) contrast(1.1)",
                        }}
                      >
                        {/* Gradient border using pseudo-element */}
                        <div
                          className="absolute inset-0 rounded-[62px] pointer-events-none transition-all duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "linear-gradient(70deg, rgba(18, 15, 63, 0.5) 0%, rgba(89, 179, 228, 0.5) 25%, rgba(255, 255, 255, 0.5) 50%, rgba(89, 179, 228, 0.5) 75%, rgba(18, 15, 63, 0.5) 100%)",
                            padding: "1px",
                            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            maskComposite: "xor",
                            WebkitMask:
                              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            WebkitMaskComposite: "xor",
                            opacity: "0.5",
                          }}
                        />
                        <div
                          className="absolute inset-0 rounded-[62px] pointer-events-none transition-all duration-300 group-hover:opacity-100 opacity-0"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(18, 15, 63, 1) 0%, rgba(89, 179, 228, 1) 25%, rgba(255, 255, 255, 1) 50%, rgba(89, 179, 228, 1) 75%, rgba(18, 15, 63, 1) 100%)",
                            padding: "1px",
                            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            maskComposite: "xor",
                            WebkitMask:
                              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            WebkitMaskComposite: "xor",
                            boxShadow:
                              "inset 4px 4px 8px rgba(255, 255, 255, 0.2), inset -4px -4px 8px rgba(255, 255, 255, 0.2)",
                          }}
                        />
                        {/* Light fill effect - extremely smooth white to grey blend */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 rounded-[62px] opacity-0 group-hover:opacity-100 motion-safe:group-hover:animate-cornerFill"
                          style={{
                            background: "linear-gradient(to left, rgba(255,255,255,0.9) 0%, rgba(240,240,240,0.85) 3%, rgba(220,220,220,0.75) 8%, rgba(180,180,180,0.6) 15%, rgba(150,150,150,0.5) 25%, rgba(130,130,130,0.42) 35%, rgba(120,120,120,0.38) 45%, rgba(115,115,115,0.32) 55%, rgba(110,110,110,0.25) 65%, rgba(105,105,105,0.18) 75%, rgba(100,100,100,0.12) 85%, rgba(95,95,95,0.06) 92%, rgba(90,90,90,0.02) 97%, rgba(90,90,90,0) 100%)",
                          }}
                        />
                        {isSubmitting
                          ? "Sending..."
                          : contactData?.fields?.button || "Send Message"}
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
          }
        ></GlassCard>
      </div>
    </div>
  );
}
