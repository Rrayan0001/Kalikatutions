import { painPoints, scholarshipHighlights, solutions } from '../content';
import RevealOnScroll from './RevealOnScroll';

export default function ServicesHero() {
  return (
    <section className="min-h-[100svh] lg:min-h-[150vh]">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[100svh] lg:min-h-[150vh]">
        <div className="flex items-start justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-24 bg-black">
          <RevealOnScroll direction="left" className="space-y-6 sm:space-y-8 max-w-xl lg:sticky lg:top-32">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal text-white leading-tight tracking-tight">
              SERVICES
            </h1>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
              This page now explains the journey in three stages: what families are worried about, how Kalika responds in the classroom, and why the scholarship offer is such a strong conversion hook.
            </p>
          </RevealOnScroll>
        </div>

        <div className="flex flex-col justify-start px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-24 bg-[#F5F5F5] space-y-8 sm:space-y-12 lg:space-y-16 xl:space-y-20">
          <RevealOnScroll className="space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
            <p className="text-gray-800 text-base sm:text-lg lg:text-xl leading-relaxed">
              Families usually arrive with stress, low confidence, and uncertainty. Kalika&apos;s messaging now addresses those pain points directly instead of sounding like a generic education platform.
            </p>
          </RevealOnScroll>

          {painPoints.map((item, index) => (
            <RevealOnScroll key={item.title} delayMs={index * 70}>
              <div className="animated-card space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6 lg:gap-8">
                  <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                    Challenge
                  </h3>
                  <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                    {item.title}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}

          {solutions.map((item, index) => (
            <RevealOnScroll key={item.title} delayMs={index * 70}>
              <div className="animated-card space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6 lg:gap-8">
                  <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                    Solution
                  </h3>
                  <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                    {item.eyebrow}
                  </h4>
                </div>
                <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}

          <RevealOnScroll>
            <div className="animated-card space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-6 lg:gap-8">
                <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                  Hook
                </h3>
                <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                  {scholarshipHighlights[0].title}
                </h4>
              </div>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                {scholarshipHighlights[0].description}
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
