import ParallaxImage from './ParallaxImage';
import RevealOnScroll from './RevealOnScroll';
import { scholarshipHighlights, scholarshipInquiryHref } from '../content';

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-18 lg:py-24 xl:py-28 bg-[linear-gradient(120deg,_#071a31_0%,_#08172A_42%,_#0C223C_100%)] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,_rgba(231,201,138,0.18),_transparent_28%),radial-gradient(circle_at_88%_16%,_rgba(255,255,255,0.08),_transparent_34%),radial-gradient(circle_at_75%_88%,_rgba(231,201,138,0.14),_transparent_30%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <RevealOnScroll className="relative z-10 mb-10 sm:mb-12 lg:mb-16">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex rounded-full border border-[#E7C98A]/55 bg-[#E7C98A]/10 px-4 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#E7C98A]">
                Scholarship Spotlight
              </p>
              <p className="inline-flex rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-white/80">
                Limited Merit Seats
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal tracking-tight leading-[1.02]">
              Turn academic ambition into a premium 100% scholarship win.
            </h2>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-white/75 max-w-3xl">
              This section is now designed to convert faster: clear offer value, emotional proof, and future-outcome storytelling that pushes families to enquire now.
            </p>
          </div>
        </RevealOnScroll>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <RevealOnScroll direction="left" className="lg:col-span-7 h-full flex flex-col">
            <article className="animated-panel relative h-full flex-grow lg:min-h-[560px] rounded-[2rem] overflow-hidden border border-[#E7C98A]/25 bg-[linear-gradient(160deg,_rgba(255,255,255,0.08),_rgba(255,255,255,0.03))]">
              <div className="relative h-[320px] sm:h-[440px]">
                <ParallaxImage
                  src={scholarshipHighlights[0].image!}
                  alt={scholarshipHighlights[0].alt!}
                  className={`${scholarshipHighlights[0].imageClassName ?? 'object-cover object-center'} transition-transform duration-700 ease-out hover:scale-[1.05]`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="orbital-ring absolute -left-10 -bottom-12 h-56 w-56 rounded-full border border-[#E7C98A]/35" />
                <div className="orbital-ring orbital-ring-delay absolute left-8 -bottom-14 h-52 w-52 rounded-full border border-[#E7C98A]/20" />
                <div className="absolute right-6 top-6 rounded-2xl border border-[#E7C98A]/50 bg-[#071a31]/80 px-4 py-3 backdrop-blur">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#E7C98A]">
                    Premium Badge
                  </p>
                  <p className="mt-1 text-2xl font-serif">100%</p>
                </div>
              </div>
              <div className="p-6 sm:p-8 lg:p-10">
                <p className="text-xs uppercase tracking-[0.3em] text-[#E7C98A]">
                  {scholarshipHighlights[0].title}
                </p>
                <h3 className="mt-3 text-2xl sm:text-3xl lg:text-[2.15rem] font-serif leading-tight">
                  A premium scholarship built to reward merit and unlock top-level support.
                </h3>
                <p className="mt-4 max-w-2xl text-sm sm:text-base lg:text-lg text-white/80 leading-relaxed">
                  {scholarshipHighlights[0].description}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={scholarshipInquiryHref}
                    className="animated-button animated-button-solid-gold inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#E7C98A] bg-[#E7C98A] px-6 py-3 text-sm font-medium uppercase tracking-[0.16em] text-[#17120B]"
                  >
                    Apply For Scholarship
                  </a>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-white/75">
                    <span className="spark-dot h-2 w-2 rounded-full bg-[#E7C98A]" />
                    Admissions Open
                  </span>
                </div>
              </div>
            </article>
          </RevealOnScroll>

          <div className="lg:col-span-5 space-y-6 lg:space-y-8">
            <RevealOnScroll delayMs={80} direction="right">
              <article className="animated-card rounded-[2rem] overflow-hidden border border-white/15 bg-[linear-gradient(145deg,_rgba(255,255,255,0.09),_rgba(255,255,255,0.03))]">
                <div className="relative h-56 sm:h-64">
                <ParallaxImage
                  src={scholarshipHighlights[1].image!}
                  alt={scholarshipHighlights[1].alt!}
                  className={`${scholarshipHighlights[1].imageClassName} transition-transform duration-700 ease-out hover:scale-[1.05]`}
                />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#E7C98A]">Achievement Feel</p>
                  <h3 className="mt-3 text-2xl font-serif leading-tight">{scholarshipHighlights[1].title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    {scholarshipHighlights[1].description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>

            <RevealOnScroll delayMs={150} direction="right">
              <article className="animated-card relative rounded-[2rem] overflow-hidden border border-[#E7C98A]/20 bg-[radial-gradient(circle_at_top,_rgba(244,201,120,0.34),_transparent_44%),linear-gradient(180deg,_rgba(255,255,255,0.09),_rgba(255,255,255,0.03))]">
                <div className="shimmer-sweep p-6 sm:p-7">
                  <div className="rounded-[1.5rem] border border-[#E7C98A]/30 bg-[#0C223C] px-5 py-8 sm:px-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-[#E7C98A]">
                      Future Path
                    </p>
                    <div className="mt-6 flex items-end justify-between gap-4">
                      <div className="space-y-3">
                        <div className="h-2 w-16 rounded-full bg-[#E7C98A]/70" />
                        <div className="h-2 w-24 rounded-full bg-[#E7C98A]/45" />
                        <div className="h-2 w-20 rounded-full bg-[#E7C98A]/25" />
                      </div>
                      <div className="pulse-orb h-24 w-24 rounded-full border border-[#E7C98A]/40 bg-[radial-gradient(circle,_rgba(255,232,189,0.95),_rgba(255,209,102,0.22)_45%,_transparent_72%)]" />
                    </div>
                    <div className="mt-8 h-24 rounded-[999px_999px_0_0] border-t border-l border-r border-[#E7C98A]/35 bg-gradient-to-t from-[#0F2A47] to-transparent" />
                  </div>
                  <h3 className="mt-6 text-2xl font-serif">{scholarshipHighlights[2].title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
                    {scholarshipHighlights[2].description}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>

        <RevealOnScroll delayMs={180} className="relative z-10 mt-8 sm:mt-10 lg:mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              'Merit-first admissions',
              'Confidence-building mentorship',
              'A clearer path to stronger exam outcomes',
            ].map((item, index) => (
              <div
                key={item}
                className="animated-card rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-sm sm:text-base text-white/80"
              >
                <p className="inline-flex items-center gap-2">
                  <span
                    className="spark-dot h-2 w-2 rounded-full bg-[#E7C98A]"
                    style={{ animationDelay: `${index * 220}ms` }}
                  />
                  {item}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
