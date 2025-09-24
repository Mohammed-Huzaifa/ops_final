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

  return (
    <div
      className={`fixed inset-0 z-[9999] flex justify-center items-end transition-transform duration-500 ${
        isOpen ? "translate-y-0" : "translate-y-full"
      } ${!isOpen ? "pointer-events-none" : ""}`}
      style={{
        visibility: isOpen ? "visible" : "hidden"
      }}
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
      <div className="w-full bg-transparent rounded-t-[32px] overflow-hidden relative max-h-[700px] md:max-h-none overflow-y-auto">
        {/* Glass backdrop layer - moves with the modal */}
        <div
          className="absolute inset-0 w-full h-full min-h-[700px] md:h-[800px] rounded-t-[32px]"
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
              <div className="w-full h-full min-h-[700px] md:h-[800px] rounded-t-[32px]">
                <div
                  className="w-full h-full rounded-t-[32px] flex items-center justify-center px-4 sm:px-8 md:px-12 py-4 sm:py-6 md:py-0"
                  style={{
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderBottom: "none",
                    boxSizing: "border-box",
                  }}
                >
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
                      className="w-full text-[24px] sm:text-[32px] md:text-[60px] font-light text-center leading-[32px] sm:leading-[40px] md:leading-[80px] mb-4 sm:mb-6 md:mb-[32px] text-white"
                      style={{ fontFamily: "TestSohne, sans-serif" }}
                    >
                      {contactData?.fields?.heading || "Contact Us"}
                    </h2>

                    <div className="w-full flex flex-col md:flex-row md:items-center md:space-x-[38px] space-y-3 md:space-y-0 mb-4 sm:mb-6 md:mb-10">
                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="name"
                          className="block text-[10px] text-white leading-[20px] mb-1"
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
                          className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black bg-white border-b-2 border-white focus:outline-none rounded-[4px] h-[32px] sm:h-[36px] md:h-auto"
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
                          className="block text-[10px] text-white leading-[20px] mb-1"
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
                          className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black bg-white border-b-2 border-white focus:outline-none rounded-[4px] h-[32px] sm:h-[36px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.lastName && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="w-full flex flex-col md:flex-row md:items-center md:space-x-[38px] space-y-3 md:space-y-0 mb-4 sm:mb-6 md:mb-10">
                      <div className="relative w-full md:w-1/2">
                        <label
                          htmlFor="email"
                          className="block text-[10px] text-white leading-[20px] mb-1"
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
                          className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black bg-white border-b-2 border-white focus:outline-none rounded-[4px] h-[32px] sm:h-[36px] md:h-auto"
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
                          className="block text-[10px] text-white leading-[20px] mb-1"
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
                          className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black bg-white border-b-2 border-white focus:outline-none rounded-[4px] h-[32px] sm:h-[36px] md:h-auto"
                          style={{ fontFamily: "TestSohne, sans-serif" }}
                        />
                        {errors.company && (
                          <p className="absolute text-[12px] text-[#217598] mt-1">
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="w-full relative mb-4 sm:mb-6 md:mb-10">
                      <label
                        htmlFor="interest"
                        className="block text-[10px] text-white leading-[20px] mb-1"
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
                        className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black border-b-2 border-white focus:outline-none bg-white rounded-[4px] h-[32px] sm:h-[36px] md:h-auto"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      />
                    </div>

                    <div className="relative w-full mb-3 sm:mb-4 md:mb-6">
                      <label
                        htmlFor="message"
                        className="block text-[10px] text-white leading-[20px] mb-1"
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
                        className="w-full px-[14px] py-[6px] sm:py-[8px] md:py-[10px] text-[16px] font-extrabold text-black bg-white border-b-2 border-white focus:outline-none resize-none rounded-[4px] h-[64px] sm:h-[72px] md:h-auto"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      />
                      {errors.message && (
                        <p className="absolute text-[12px] text-[#217598] mt-1">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div
                      className="mb-4 sm:mb-6 md:mb-10 text-[10px] sm:text-[11px] md:text-[12px] text-white text-center"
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
                        className="flex items-center font-light justify-center gap-x-4 w-full h-full text-[12px] sm:text-[14px] md:text-[16px] leading-[36px] sm:leading-[40px] md:leading-[46px] text-white rounded-[62px] group transition-colors disabled:bg-blue-400 relative overflow-hidden bg-transparent border-none cursor-pointer"
                        style={{
                          fontFamily: "TestSohne, sans-serif",
                          background: "transparent",
                          // backdropFilter: "blur(4px) saturate(180%)",
                          // WebkitBackdropFilter: "blur(4px) saturate(180%)",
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
                          border: "1px solid transparent",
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
                        {/* Hover gradient with 30-degree rotation */}
                        <div
                          className="absolute inset-0 rounded-[62px] pointer-events-none transition-all duration-300 group-hover:opacity-100 opacity-0"
                          style={{
                            background:
                              "linear-gradient(140deg, rgba(18, 15, 63, 1) 0%, rgba(89, 179, 228, 1) 25%, rgba(255, 255, 255, 1) 50%, rgba(89, 179, 228, 1) 75%, rgba(18, 15, 63, 1) 100%)",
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
                </div>
              </div>
            </div>
          }
        ></GlassCard>
      </div>
    </div>
  );
}
