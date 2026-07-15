'use client';

import RevealOnScroll from './RevealOnScroll';

export default function MeetOurTeam() {
  const reasons = [
    {
      name: 'Focused Attention',
      role: 'Students are seen, heard, and guided with care.',
    },
    {
      name: 'Real Engagement',
      role: 'Classes feel active, disciplined, and easier to follow.',
    },
    {
      name: 'Scholarship Motivation',
      role: 'The offer creates urgency and gives families something powerful to respond to.',
    },
  ];

  return (
    <section className="min-h-[100svh] lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 lg:bg-[#F8F4EC]">
          <RevealOnScroll className="space-y-6 sm:space-y-8 max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal leading-tight tracking-tight">
              WHY PARENTS
              <br />
              CONNECT
            </h2>

            <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
              At Kalika, our program is built on understanding every child&apos;s unique pace. We focus on transforming academic anxiety into active participation and real academic confidence, making quality learning support highly personal and accessible.
            </p>
          </RevealOnScroll>
        </div>

        <div className="w-full lg:w-1/2 px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-10 sm:py-16 lg:py-20 bg-black">
          <div className="grid gap-5">
            {reasons.map((reason, index) => (
              <RevealOnScroll key={reason.name} delayMs={index * 90} direction="right">
                <article
                  className="animated-card rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-7 text-white"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-[#E7C98A]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-2xl font-serif">
                    {reason.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-gray-300 leading-relaxed">
                    {reason.role}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
