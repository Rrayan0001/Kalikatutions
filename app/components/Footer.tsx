import Link from 'next/link';
import RevealOnScroll from './RevealOnScroll';
import { branchAddress, businessHours, mapsHref, phoneNumbers, whatsappNumber } from '../content';

export default function Footer() {
  return (
    <footer className="mesh-glow bg-[#17120B] py-12 sm:py-16 lg:py-20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12">
          <RevealOnScroll className="lg:col-span-5">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal">
                Kalika Tuition
              </h3>
              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-md">
                Personal attention, focused classroom teaching, concept clarity, and a premium scholarship-led admissions story.
              </p>
              <p className="mt-5 text-white/70">{businessHours}</p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={90} className="lg:col-span-3">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-[#E7C98A]">Quick Links</p>
              <Link href="/" className="nav-link block text-white/80 hover:text-white transition-colors">
                Home
              </Link>
              <Link href="/about" className="nav-link block text-white/80 hover:text-white transition-colors">
                About
              </Link>
              <Link href="/services" className="nav-link block text-white/80 hover:text-white transition-colors">
                Services
              </Link>
              <Link href="/#contact" className="nav-link block text-white/80 hover:text-white transition-colors">
                Scholarship Enquiry
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180} className="lg:col-span-4">
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-[#E7C98A]">Connect</p>
              <a href={`tel:${phoneNumbers[0]}`} className="block text-white/80 hover:text-white transition-colors">
                Call: {phoneNumbers[0]}
              </a>
              <a href={`tel:${phoneNumbers[1]}`} className="block text-white/80 hover:text-white transition-colors">
                Alt: {phoneNumbers[1]}
              </a>
              <a
                href={`https://wa.me/91${whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="block text-white/80 hover:text-white transition-colors"
              >
                WhatsApp: {whatsappNumber}
              </a>
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delayMs={210} className="mt-10 rounded-3xl border border-white/10 bg-white/[0.04] px-5 sm:px-7 py-6 sm:py-7">
          <p className="text-xs uppercase tracking-[0.25em] text-[#E7C98A]">Branch Address</p>
          <p className="mt-3 text-white/75 leading-relaxed max-w-5xl">{branchAddress}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={mapsHref}
              target="_blank"
              rel="noreferrer"
              className="animated-button inline-flex rounded-full border border-[#E7C98A] px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-[#E7C98A] hover:bg-[#E7C98A] hover:text-[#17120B]"
            >
              Open in Google Maps
            </a>
            <a
              href={`https://wa.me/91${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="animated-button inline-flex rounded-full border border-white/30 px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-white/85 hover:bg-white hover:text-[#17120B]"
            >
              Message on WhatsApp
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delayMs={220} className="mt-12 pt-8 border-t border-white/10">
          <p className="text-sm text-white/55">
            © 2026 Kalika Tuition. Admissions and scholarship enquiries are open Monday to Saturday.
          </p>
        </RevealOnScroll>
      </div>
    </footer>
  );
}
