'use client';

import { useState } from 'react';
import RevealOnScroll from './RevealOnScroll';
import ParallaxImage from './ParallaxImage';
import {
  branchAddress,
  businessHours,
  mapsEmbedHref,
  mapsHref,
  phoneNumbers,
  whatsappNumber,
} from '../content';

export default function Contact() {
  const [contactImageSrc, setContactImageSrc] = useState('/images/contact.jpg');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const validateForm = () => {
    const newErrors = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    };
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
      isValid = false;
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Invalid email address';
      isValid = false;
    }

    if (formData.phone.trim()) {
      const cleaned = formData.phone.replace(/\D/g, '');
      if (cleaned.length !== 10) {
        newErrors.phone = 'Phone number must be exactly 10 digits';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const enquiryLines = [
      'Hello Kalika Tuition Team,',
      '',
      'I would like to enquire about admissions/scholarship.',
      '',
      `Name: ${formData.firstName} ${formData.lastName}`.trim(),
      `Email: ${formData.email}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      `Message: ${formData.message || 'Not provided'}`,
      '',
      `Preferred Time Mentioned: ${businessHours}`,
    ];

    const whatsappMessage = encodeURIComponent(enquiryLines.join('\n'));
    const whatsappLink = `https://wa.me/91${whatsappNumber}?text=${whatsappMessage}`;
    window.open(whatsappLink, '_blank', 'noopener,noreferrer');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error dynamically when typing
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  const addressLines = [
    '2nd Floor, GS Complex',
    'Opposite to Nikhil Enclave Layout',
    'RTO Bypass Road, Singhnayakanhalli',
    'Yelahanka, Bengaluru 560064',
  ];

  return (
    <section id="contact" className="min-h-[100svh] bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[280px] sm:min-h-[400px] lg:min-h-0 lg:self-stretch w-full bg-[#17120B] text-white relative overflow-hidden">
          <ParallaxImage
            src={contactImageSrc}
            alt="Confident student with books while parent and tutor discuss progress"
            className="object-cover object-[54%_35%] sm:object-center"
            onError={() => setContactImageSrc('/images/student-achievement.jpeg')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20" />

          <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-10 lg:p-14 xl:p-20">
            <RevealOnScroll direction="left">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[#E7C98A] drop-shadow-sm">
                Next Step
              </p>
              <h3 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight drop-shadow-md">
                Turn interest into an enquiry while the scholarship hook is fresh.
              </h3>
            </div>
            </RevealOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <RevealOnScroll delayMs={80} direction="scale" className="h-full">
              <div className="animated-card rounded-[1.75rem] bg-white/5 border border-white/10 p-5 h-full flex flex-col justify-start">
                <p className="text-sm uppercase tracking-[0.2em] text-[#E7C98A]">
                  Parent Call
                </p>
                <a href={`tel:${phoneNumbers[0]}`} className="mt-3 block text-base text-white hover:text-[#E7C98A]">
                  {phoneNumbers[0]}
                </a>
                <a href={`tel:${phoneNumbers[1]}`} className="mt-1 block text-base text-white hover:text-[#E7C98A]">
                  {phoneNumbers[1]}
                </a>
              </div>
              </RevealOnScroll>
              <RevealOnScroll delayMs={150} direction="scale" className="h-full">
              <div className="animated-card rounded-[1.75rem] bg-white/5 border border-white/10 p-5 h-full flex flex-col justify-start">
                <p className="text-sm uppercase tracking-[0.2em] text-[#E7C98A]">
                  WhatsApp
                </p>
                <a
                  href={`https://wa.me/91${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-base text-white hover:text-[#E7C98A]"
                >
                  +91 {whatsappNumber}
                </a>
                <p className="mt-2 text-sm text-white/75">Fastest way to ask about admissions and scholarship.</p>
              </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-start px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 min-h-[300px] sm:min-h-[400px] lg:min-h-screen bg-[#F8F4EC]">
          <RevealOnScroll direction="right">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] mb-4">
              Scholarship Enquiry
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal mb-4 sm:mb-6 leading-tight text-[#17120B]">
              Let&apos;s talk about the right batch for your child
            </h2>

            <p className="text-lg sm:text-xl lg:text-2xl mb-4 text-[#4E3A1E]">
              Apply, enquire, or request a callback
            </p>

            <p className="text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 lg:mb-12 xl:mb-16 text-gray-700 leading-relaxed">
              Use this form for admissions, class details, scholarship eligibility, or a quick counselling conversation with the Kalika team.
            </p>

            <div className="mb-8 sm:mb-10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <a
                href={`tel:${phoneNumbers[0]}`}
                className="animated-card rounded-xl border border-[#17120B]/15 bg-white/70 px-4 py-3 text-[#17120B]"
              >
                Call: {phoneNumbers[0]}
              </a>
              <a
                href={`https://wa.me/91${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="animated-card rounded-xl border border-[#17120B]/15 bg-white/70 px-4 py-3 text-[#17120B]"
              >
                WhatsApp: {whatsappNumber}
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={90} direction="scale" className="mb-8 sm:mb-10 lg:mb-12">
            <div className="rounded-[2rem] border border-[#1f2b2a] bg-[radial-gradient(circle_at_18%_8%,_rgba(231,201,138,0.14),_transparent_28%),linear-gradient(170deg,_#17201f_0%,_#0a1213_68%,_#040809_100%)] p-5 sm:p-6 text-white">
              <p className="text-2xl font-semibold tracking-wide text-[#E7C98A]">Location</p>
              <div className="mt-5 overflow-hidden rounded-[1.6rem] border border-white/20">
                <iframe
                  title="Kalika Tuition Location Map"
                  src={mapsEmbedHref}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 sm:h-64 w-full"
                />
              </div>
              <div className="mt-5 space-y-1.5 text-base sm:text-lg leading-relaxed text-white/75">
                {addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <a
                href={mapsHref}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex text-lg sm:text-xl font-medium text-white/85 hover:text-[#E7C98A] transition-colors"
              >
                Open in Google Maps
              </a>
              <p className="mt-3 text-sm text-white/60">{businessHours}</p>
              <p className="sr-only">{branchAddress}</p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120} direction="up">
          <form onSubmit={handleSubmit} noValidate className="space-y-6 sm:space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm mb-2">
                  First name *
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`w-full border-b py-2 focus:outline-none transition-colors ${
                    errors.firstName ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-black'
                  }`}
                />
                {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm mb-2">
                  Last name *
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`w-full border-b py-2 focus:outline-none transition-colors ${
                    errors.lastName ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-black'
                  }`}
                />
                {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-sm mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full border-b py-2 focus:outline-none transition-colors ${
                  errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-black'
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm mb-2">
                Phone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`w-full border-b py-2 focus:outline-none transition-colors ${
                  errors.phone ? 'border-red-400 focus:border-red-500' : 'border-gray-300 focus:border-black'
                }`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-sm mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="animated-button w-full sm:w-auto border-2 border-black px-10 py-3 text-base hover:bg-black hover:text-white transition-colors duration-300 mt-4"
            >
              Send Enquiry
            </button>
          </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
