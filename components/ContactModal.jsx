'use client'

import { useEffect, useState } from 'react'
import { useContentful } from '../lib/ContentfulContext'
import Image from 'next/image'

export default function ContactModal({ locale, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
    interest: '',
  })

  const [errors, setErrors] = useState({});

  const { contactData } = useContentful()
  console.log("CONTACT", contactData)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Custom required field validation
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please complete this required field.";
    if (!formData.lastName.trim()) newErrors.lastName = "Please complete this required field.";
    if (!formData.email.trim()) newErrors.email = "Please complete this required field.";
    if (!formData.company.trim()) newErrors.company = "Please complete this required field.";
    if (!formData.message.trim()) newErrors.message = "Please complete this required field.";

    // If there are errors, stop submit
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitMessage('Thank you for your message. We will get back to you soon!');
      setFormData({
        name: '', lastName: '', email: '', company: '', message: '', interest: ''
      });
    } catch (error) {
      setSubmitMessage('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const clearState = () => {
    setErrors({});
    setFormData({
      name: '', lastName: '', email: '', company: '', message: '', interest: ''
    });
  }

  useEffect(() => {
    setErrors({})
  }, [onClose])

  return (
    <div
      style={{
        boxShadow: '0px 14px 50px 30px rgba(0, 0, 0, 0.15)'
      }}
      className={`fixed inset-0 z-50 flex justify-center items-end transition-transform duration-500 ${isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
    >
      {/* Outer full-screen container */}
      <div className="w-screen h-[776px] bg-white rounded-t-[32px] overflow-hidden">
        {/* Inner max-width container */}
        <div className="flex w-full  h-full mx-auto">
          {/* Blue Side */}
          <div className="w-[38%] bg-[#217598] relative flex items-center pr-[60px]">
            {/* Add left-side visuals here */}
            {contactData?.media.fields.file.url && (
              <Image
                src={`https:${contactData?.media.fields.file.url}`}
                alt={"Contact Us"}
                width={700}
                height={200}
                className="w-[100%] h-auto"
              />
            )}
          </div>

          {/* White Side */}
          <div className="w-[62%] bg-white flex items-center justify-center relative px-12">

            <form onSubmit={handleSubmit} className="flex flex-col items-end max-h-[686px] overflow-y-scroll relative w-full max-w-[700px]">
              <button
                onClick={() => { clearState(); onClose() }}
                className="absolute top-0 right-[0] text-2xl"
              >
                ✕
              </button>
              <h2 className="w-full text-[60px] leading-[80px] mb-[40px] text-[#193046]">{contactData?.heading}</h2>

              <div className="w-full flex items-center space-x-[38px] mb-10">
                <div className='relative w-1/2'>
                  <label htmlFor="name" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                    {contactData?.firstName}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none"
                  />
                  {errors.name && (
                    <p className="absolute text-[12px] text-[#217598] mt-1">{errors.name}</p>
                  )}
                </div>

                <div className='relative w-1/2'>
                  <label htmlFor="lastName" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                    {contactData?.lastName}
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none"
                  />
                  {errors.lastName && (
                    <p className="absolute text-[12px] text-[#217598] mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="w-full flex items-center space-x-[38px] mb-10">
                <div className='relative w-1/2'>
                  <label htmlFor="email" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                    {contactData?.email}
                  </label>
                  <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none"
                  />
                  {errors.email && (
                    <p className="absolute text-[12px] text-[#217598] mt-1">{errors.email}</p>
                  )}
                </div>

                <div className='relative w-1/2'>
                  <label htmlFor="company" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                    {contactData?.company}
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none"
                  />
                  {errors.company && (
                    <p className="absolute text-[12px] text-[#217598] mt-1">{errors.company}</p>
                  )}
                </div>
              </div>

              <div className="w-full relative mb-10">
                <label htmlFor="interest" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                  {contactData?.interestedIn}
                </label>

                <select
                  id="interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                  className="w-full appearance-none px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none bg-transparent"
                >
                  <option value="" disabled>Select an option</option>
                  <option value="option1">Solution A</option>
                  <option value="option2">Solution B</option>
                  <option value="option3">Solution C</option>
                </select>

                {/* Custom arrow */}
                <div className="pointer-events-none absolute right-[14px] top-[55%]">
                  <svg
                    className="w-6 h-6 text-[#141414]" // 👈 Bigger size here
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>

              <div className='relative w-full mb-6'>
                <label htmlFor="message" className="block text-[16px] text-[#9E9E9E] leading-[20px] mb-4">
                  {contactData?.message}
                </label>
                <input
                  type="text"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-[14px] py-[10px] text-[16px] font-extrabold text-[#141414] border-b-2 border-black focus:outline-none"
                />
                {errors.message && (
                  <p className="absolute text-[12px] text-[#217598] mt-1">{errors.message}</p>
                )}
              </div>

              <div className="mb-10 text-[12px]">
                {contactData?.description}
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-x-4 w-[250px] h-[50px] text-[20px] leading-[46px] justify-self-end bg-[#217598] border-2 border-[#217598] text-white rounded-[62px] group transition-colors disabled:bg-blue-400"
                >
                  {isSubmitting ? 'Sending...' : contactData?.button}
                  <img
                    src="/assets/images/arrowRight.png"
                    className="w-[16px] h-[14px] duration-200 group-hover:scale-x-[1.4] origin-left"
                  />
                </button>
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-md ${submitMessage.includes('error') ? 'bg-red-50 text-red-800' : 'bg-green-50 text-green-800'}`}>
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
