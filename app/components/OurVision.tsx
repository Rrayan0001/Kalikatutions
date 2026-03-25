import RevealOnScroll from './RevealOnScroll';

export default function OurVision() {
  return (
    <section id="mission" className="min-h-[100svh] lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 bg-black lg:bg-black">
          <RevealOnScroll direction="left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal text-white leading-tight tracking-tight">
              OUR PROMISE
            </h2>
          </RevealOnScroll>
        </div>

        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 lg:bg-[#F8F4EC]">
          <RevealOnScroll direction="right" className="space-y-6 sm:space-y-8 max-w-xl">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">
              From confusion to clarity
            </h3>

            <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
              The mission on this site is no longer generic. It now centers on reducing study stress, rebuilding student confidence, giving parents reassurance, and making excellent guidance feel accessible through a premium scholarship offer.
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
