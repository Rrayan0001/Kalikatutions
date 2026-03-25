import Link from 'next/link';
import RevealOnScroll from './RevealOnScroll';

export default function AboutHero() {
  return (
    <section className="min-h-[100svh] lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 lg:bg-[#F8F4EC]">
          <div className="space-y-6 sm:space-y-8 max-w-xl">
            <RevealOnScroll>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal leading-tight tracking-tight">
                WHY KALIKA
                <br />
                MATTERS
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delayMs={90}>
              <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
                Kalika Tuition is positioned here as the bridge between pressure and progress. The brand story now speaks directly to stressed students and concerned parents, then shows how personal teaching and scholarship opportunities create a more hopeful path forward.
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={160}>
              <Link
                href="#mission"
                className="animated-button inline-block w-full sm:w-auto text-center border-2 border-black px-8 py-3 text-sm lg:text-base hover:bg-black hover:text-white transition-colors duration-300"
              >
                Explore
              </Link>
            </RevealOnScroll>
          </div>
        </div>

        <div className="w-full lg:w-1/2 min-h-[300px] sm:min-h-[400px] lg:min-h-full bg-[#17120B] text-white">
          <div className="h-full flex flex-col justify-between px-4 sm:px-10 lg:px-14 xl:px-20 py-10 sm:py-12 lg:py-16 gap-8">
            <RevealOnScroll direction="right" className="max-w-md">
              <p className="text-xs uppercase tracking-[0.35em] text-[#E7C98A]">
                Brand Positioning
              </p>
              <h3 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight">
                Calm guidance for students.
                <br />
                Reassurance for parents.
              </h3>
            </RevealOnScroll>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
              <RevealOnScroll delayMs={120} direction="scale">
              <div className="animated-card rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-serif text-[#E7C98A]">01</p>
                <p className="mt-3 text-sm text-white/75">
                  Stronger emotional connection than generic tuition websites.
                </p>
              </div>
              </RevealOnScroll>
              <RevealOnScroll delayMs={200} direction="scale">
              <div className="animated-card rounded-[1.75rem] border border-white/10 bg-white/5 p-5">
                <p className="text-3xl font-serif text-[#E7C98A]">02</p>
                <p className="mt-3 text-sm text-white/75">
                  Clear path from worry to action using the scholarship hook.
                </p>
              </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
