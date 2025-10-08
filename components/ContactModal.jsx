"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";

export default function ContactModal({ isOpen, onClose, contactData }) {
  // Use useState to store the reCAPTCHA disabled state to prevent re-evaluation
  const [isRecaptchaDisabled] = useState(() => process.env.NEXT_PUBLIC_DISABLE_RECAPTCHA === 'true');
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    company: "",
    message: "",
    interest: "",
    country: "",
  });
  const [errors, setErrors] = useState({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const recaptchaRef = useRef(null);
  const recaptchaWidgetId = useRef(null);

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
    if (!formData.country.trim())
      newErrors.country = "Please select your country.";

    // Validate reCAPTCHA (skip if disabled)
    if (!isRecaptchaDisabled && !recaptchaToken) {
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
        country: "",
      });
      setRecaptchaToken("");

      // Reset reCAPTCHA
      if (!isRecaptchaDisabled && window.grecaptcha && recaptchaWidgetId.current !== null) {
        window.grecaptcha.reset(recaptchaWidgetId.current);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitMessage("An error occurred. Please try again.");

      // Reset reCAPTCHA on error
      setRecaptchaToken("");
      if (!isRecaptchaDisabled && window.grecaptcha && recaptchaWidgetId.current !== null) {
        window.grecaptcha.reset(recaptchaWidgetId.current);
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
      country: "",
    });
    setRecaptchaToken("");
    if (!isRecaptchaDisabled && window.grecaptcha && recaptchaWidgetId.current !== null) {
      window.grecaptcha.reset(recaptchaWidgetId.current);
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

  // Load reCAPTCHA script and render widget
  useEffect(() => {
    if (isOpen && !isRecaptchaDisabled) {
      // Setup callback for reCAPTCHA
      window.onRecaptchaSuccess = (token) => {
        setRecaptchaToken(token);
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.recaptcha;
          return newErrors;
        });
      };

      const renderRecaptcha = () => {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
          if (window.grecaptcha && window.grecaptcha.render && recaptchaRef.current && recaptchaWidgetId.current === null) {
            try {
              const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
              if (!siteKey) {
                console.error('reCAPTCHA site key is missing!');
                return;
              }
              recaptchaWidgetId.current = window.grecaptcha.render(recaptchaRef.current, {
                sitekey: siteKey,
                callback: 'onRecaptchaSuccess',
              });
            } catch (e) {
              console.warn('Error rendering reCAPTCHA:', e);
            }
          }
        }, 100);
      };

      // Check if grecaptcha is already loaded
      if (window.grecaptcha && window.grecaptcha.render) {
        renderRecaptcha();
      } else {
        // Load script if not already loaded
        let script = document.querySelector('script[src="https://www.google.com/recaptcha/api.js?render=explicit"]');
        if (!script) {
          script = document.createElement('script');
          script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
          script.async = true;
          script.defer = true;
          script.onload = renderRecaptcha;
          document.body.appendChild(script);
        } else {
          // Script exists but grecaptcha might not be ready
          const checkRecaptcha = setInterval(() => {
            if (window.grecaptcha && window.grecaptcha.render) {
              clearInterval(checkRecaptcha);
              renderRecaptcha();
            }
          }, 100);
          
          // Clear interval after 5 seconds to prevent memory leak
          setTimeout(() => clearInterval(checkRecaptcha), 5000);
        }
      }

      return () => {
        // Clean up reCAPTCHA widget
        if (!isRecaptchaDisabled && recaptchaWidgetId.current !== null && window.grecaptcha) {
          try {
            window.grecaptcha.reset(recaptchaWidgetId.current);
          } catch (e) {
            console.warn('Error resetting reCAPTCHA:', e);
          }
        }
        
        // Reset widget ID
        recaptchaWidgetId.current = null;
      };
    }
  }, [isOpen, isRecaptchaDisabled]);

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
                        htmlFor="country"
                        className="block text-left text-[10px] text-white leading-[18px] mb-0.5"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        Country *
                      </label>

                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-[10px] py-[3px] sm:py-[5px] md:py-[7px] text-[13px] sm:text-[14px] md:text-[16px] font-[400] text-black border-b sm:border-b-2 border-white focus:outline-none bg-white rounded-[4px] h-[28px] sm:h-[32px] md:h-auto"
                        style={{ fontFamily: "TestSohne, sans-serif" }}
                      >
                        <option value="">Select your country...</option>
                        <option value="Canada">Canada</option>
                        <option value="United States">United States</option>
                        <option value="Afghanistan">Afghanistan</option>
                        <option value="Albania">Albania</option>
                        <option value="Algeria">Algeria</option>
                        <option value="Andorra">Andorra</option>
                        <option value="Angola">Angola</option>
                        <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                        <option value="Argentina">Argentina</option>
                        <option value="Armenia">Armenia</option>
                        <option value="Australia">Australia</option>
                        <option value="Austria">Austria</option>
                        <option value="Azerbaijan">Azerbaijan</option>
                        <option value="Bahamas">Bahamas</option>
                        <option value="Bahrain">Bahrain</option>
                        <option value="Bangladesh">Bangladesh</option>
                        <option value="Barbados">Barbados</option>
                        <option value="Belarus">Belarus</option>
                        <option value="Belgium">Belgium</option>
                        <option value="Belize">Belize</option>
                        <option value="Benin">Benin</option>
                        <option value="Bhutan">Bhutan</option>
                        <option value="Bolivia">Bolivia</option>
                        <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                        <option value="Botswana">Botswana</option>
                        <option value="Brazil">Brazil</option>
                        <option value="Brunei">Brunei</option>
                        <option value="Bulgaria">Bulgaria</option>
                        <option value="Burkina Faso">Burkina Faso</option>
                        <option value="Burundi">Burundi</option>
                        <option value="Cabo Verde">Cabo Verde</option>
                        <option value="Cambodia">Cambodia</option>
                        <option value="Cameroon">Cameroon</option>
                        <option value="Central African Republic">Central African Republic</option>
                        <option value="Chad">Chad</option>
                        <option value="Chile">Chile</option>
                        <option value="China">China</option>
                        <option value="Colombia">Colombia</option>
                        <option value="Comoros">Comoros</option>
                        <option value="Congo">Congo</option>
                        <option value="Costa Rica">Costa Rica</option>
                        <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                        <option value="Croatia">Croatia</option>
                        <option value="Cuba">Cuba</option>
                        <option value="Cyprus">Cyprus</option>
                        <option value="Czech Republic">Czech Republic</option>
                        <option value="Democratic Republic of the Congo">Democratic Republic of the Congo</option>
                        <option value="Denmark">Denmark</option>
                        <option value="Djibouti">Djibouti</option>
                        <option value="Dominica">Dominica</option>
                        <option value="Dominican Republic">Dominican Republic</option>
                        <option value="Ecuador">Ecuador</option>
                        <option value="Egypt">Egypt</option>
                        <option value="El Salvador">El Salvador</option>
                        <option value="Equatorial Guinea">Equatorial Guinea</option>
                        <option value="Eritrea">Eritrea</option>
                        <option value="Estonia">Estonia</option>
                        <option value="Eswatini">Eswatini</option>
                        <option value="Ethiopia">Ethiopia</option>
                        <option value="Fiji">Fiji</option>
                        <option value="Finland">Finland</option>
                        <option value="France">France</option>
                        <option value="Gabon">Gabon</option>
                        <option value="Gambia">Gambia</option>
                        <option value="Georgia">Georgia</option>
                        <option value="Germany">Germany</option>
                        <option value="Ghana">Ghana</option>
                        <option value="Greece">Greece</option>
                        <option value="Grenada">Grenada</option>
                        <option value="Guatemala">Guatemala</option>
                        <option value="Guinea">Guinea</option>
                        <option value="Guinea-Bissau">Guinea-Bissau</option>
                        <option value="Guyana">Guyana</option>
                        <option value="Haiti">Haiti</option>
                        <option value="Honduras">Honduras</option>
                        <option value="Hungary">Hungary</option>
                        <option value="Iceland">Iceland</option>
                        <option value="India">India</option>
                        <option value="Indonesia">Indonesia</option>
                        <option value="Iran">Iran</option>
                        <option value="Iraq">Iraq</option>
                        <option value="Ireland">Ireland</option>
                        <option value="Israel">Israel</option>
                        <option value="Italy">Italy</option>
                        <option value="Jamaica">Jamaica</option>
                        <option value="Japan">Japan</option>
                        <option value="Jordan">Jordan</option>
                        <option value="Kazakhstan">Kazakhstan</option>
                        <option value="Kenya">Kenya</option>
                        <option value="Kiribati">Kiribati</option>
                        <option value="Kuwait">Kuwait</option>
                        <option value="Kyrgyzstan">Kyrgyzstan</option>
                        <option value="Laos">Laos</option>
                        <option value="Latvia">Latvia</option>
                        <option value="Lebanon">Lebanon</option>
                        <option value="Lesotho">Lesotho</option>
                        <option value="Liberia">Liberia</option>
                        <option value="Libya">Libya</option>
                        <option value="Liechtenstein">Liechtenstein</option>
                        <option value="Lithuania">Lithuania</option>
                        <option value="Luxembourg">Luxembourg</option>
                        <option value="Madagascar">Madagascar</option>
                        <option value="Malawi">Malawi</option>
                        <option value="Malaysia">Malaysia</option>
                        <option value="Maldives">Maldives</option>
                        <option value="Mali">Mali</option>
                        <option value="Malta">Malta</option>
                        <option value="Marshall Islands">Marshall Islands</option>
                        <option value="Mauritania">Mauritania</option>
                        <option value="Mauritius">Mauritius</option>
                        <option value="Mexico">Mexico</option>
                        <option value="Micronesia">Micronesia</option>
                        <option value="Moldova">Moldova</option>
                        <option value="Monaco">Monaco</option>
                        <option value="Mongolia">Mongolia</option>
                        <option value="Montenegro">Montenegro</option>
                        <option value="Morocco">Morocco</option>
                        <option value="Mozambique">Mozambique</option>
                        <option value="Myanmar">Myanmar</option>
                        <option value="Namibia">Namibia</option>
                        <option value="Nauru">Nauru</option>
                        <option value="Nepal">Nepal</option>
                        <option value="Netherlands">Netherlands</option>
                        <option value="New Zealand">New Zealand</option>
                        <option value="Nicaragua">Nicaragua</option>
                        <option value="Niger">Niger</option>
                        <option value="Nigeria">Nigeria</option>
                        <option value="North Korea">North Korea</option>
                        <option value="North Macedonia">North Macedonia</option>
                        <option value="Norway">Norway</option>
                        <option value="Oman">Oman</option>
                        <option value="Pakistan">Pakistan</option>
                        <option value="Palau">Palau</option>
                        <option value="Palestine">Palestine</option>
                        <option value="Panama">Panama</option>
                        <option value="Papua New Guinea">Papua New Guinea</option>
                        <option value="Paraguay">Paraguay</option>
                        <option value="Peru">Peru</option>
                        <option value="Philippines">Philippines</option>
                        <option value="Poland">Poland</option>
                        <option value="Portugal">Portugal</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Romania">Romania</option>
                        <option value="Russia">Russia</option>
                        <option value="Rwanda">Rwanda</option>
                        <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                        <option value="Saint Lucia">Saint Lucia</option>
                        <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
                        <option value="Samoa">Samoa</option>
                        <option value="San Marino">San Marino</option>
                        <option value="São Tomé and Príncipe">São Tomé and Príncipe</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="Senegal">Senegal</option>
                        <option value="Serbia">Serbia</option>
                        <option value="Seychelles">Seychelles</option>
                        <option value="Sierra Leone">Sierra Leone</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Slovakia">Slovakia</option>
                        <option value="Slovenia">Slovenia</option>
                        <option value="Solomon Islands">Solomon Islands</option>
                        <option value="Somalia">Somalia</option>
                        <option value="South Africa">South Africa</option>
                        <option value="South Korea">South Korea</option>
                        <option value="South Sudan">South Sudan</option>
                        <option value="Spain">Spain</option>
                        <option value="Sri Lanka">Sri Lanka</option>
                        <option value="Sudan">Sudan</option>
                        <option value="Suriname">Suriname</option>
                        <option value="Sweden">Sweden</option>
                        <option value="Switzerland">Switzerland</option>
                        <option value="Syria">Syria</option>
                        <option value="Taiwan">Taiwan</option>
                        <option value="Tajikistan">Tajikistan</option>
                        <option value="Tanzania">Tanzania</option>
                        <option value="Thailand">Thailand</option>
                        <option value="Timor-Leste">Timor-Leste</option>
                        <option value="Togo">Togo</option>
                        <option value="Tonga">Tonga</option>
                        <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                        <option value="Tunisia">Tunisia</option>
                        <option value="Turkey">Turkey</option>
                        <option value="Turkmenistan">Turkmenistan</option>
                        <option value="Tuvalu">Tuvalu</option>
                        <option value="Uganda">Uganda</option>
                        <option value="Ukraine">Ukraine</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Uruguay">Uruguay</option>
                        <option value="Uzbekistan">Uzbekistan</option>
                        <option value="Vanuatu">Vanuatu</option>
                        <option value="Vatican City">Vatican City</option>
                        <option value="Venezuela">Venezuela</option>
                        <option value="Vietnam">Vietnam</option>
                        <option value="Yemen">Yemen</option>
                        <option value="Zambia">Zambia</option>
                        <option value="Zimbabwe">Zimbabwe</option>
                      </select>
                      {errors.country && (
                        <p className="absolute text-[12px] text-[#217598] mt-1">
                          {errors.country}
                        </p>
                      )}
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
                        <option value="GenAI">GenAI</option>
                        <option value="Agentic AI">Agentic AI</option>
                        <option value="Other">Other</option>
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

                    {!isRecaptchaDisabled && (
                      <div className="flex flex-col items-center mb-3 sm:mb-4 md:mb-5">
                        <div
                          ref={recaptchaRef}
                        />
                        {errors.recaptcha && (
                          <p className="text-[12px] text-[#217598] mt-2">
                            {errors.recaptcha}
                          </p>
                        )}
                      </div>
                    )}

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
