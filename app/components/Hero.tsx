import ParallaxImage from './ParallaxImage';
import RevealOnScroll from './RevealOnScroll';
import { scholarshipHighlights, scholarshipInquiryHref } from '../content';

export default function Hero() {
  const scholarshipVisual = scholarshipHighlights[0];

  return (
    <section id="home" className="min-h-[calc(100svh-var(--navbar-offset))] lg:h-[calc(100vh-var(--navbar-offset))] flex items-stretch">
      <div className="w-full h-full flex flex-col lg:flex-row">
        <RevealOnScroll direction="left" className="w-full lg:w-[44%]">
          <div className="hero-media mesh-glow relative w-full h-[34svh] min-h-[240px] sm:h-[42vh] lg:h-full bg-[#D9CBB7]">
            <ParallaxImage
              src="/WhatsApp Image 2026-03-24 at 12.31.01 PM.jpeg"
              alt="Student facing study stress at home"
              priority
              className="object-cover object-[46%_42%] sm:object-[28%_50%] transition-transform duration-700 ease-out hover:scale-[1.04]"
            />
          </div>
        </RevealOnScroll>

        <div className="w-full lg:w-[56%] flex items-center justify-center px-4 sm:px-6 py-9 sm:py-10 lg:py-8 lg:px-14 xl:px-20 bg-[#F8F4EC]">
          <div className="space-y-5 sm:space-y-6 lg:space-y-8 max-w-xl">
            <RevealOnScroll delayMs={50}>
              <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#86663A]">
                Kalika Tuition
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={130}>
              <h1 className="text-4xl sm:text-6xl lg:text-6xl xl:text-7xl font-serif font-normal leading-[0.95] tracking-tight text-[#17120B]">
                STRESS TO
                <br />
                SUCCESS
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delayMs={220} direction="scale">
              <div className="floating-badge w-28 h-28 sm:w-36 sm:h-36 lg:w-44 lg:h-44 relative overflow-hidden rounded-3xl border border-[#D8C7AB] shadow-[0_18px_50px_rgba(135,101,52,0.16)] bg-[#071a31]">
                <ParallaxImage
                  src={scholarshipVisual.image!}
                  alt={scholarshipVisual.alt!}
                  className="object-contain object-center p-1 transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={280}>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                Kalika Tuition helps students move beyond study stress, low confidence, and family worry through personal attention, focused classes, concept-based teaching, and a standout 100% scholarship opportunity.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={360}>
              <div className="flex flex-wrap gap-3 text-sm sm:text-base">
                <a
                  href={scholarshipInquiryHref}
                  className="animated-button w-full sm:w-auto text-center border-2 border-black px-6 py-3 sm:px-8 hover:bg-black hover:text-white transition-colors duration-300"
                >
                  Apply for Scholarship
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
