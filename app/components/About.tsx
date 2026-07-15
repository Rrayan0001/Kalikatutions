import { painPoints } from '../content';
import RevealOnScroll from './RevealOnScroll';

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F3EEE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <RevealOnScroll className="max-w-3xl space-y-6 mb-10 sm:mb-12 lg:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A]">
            What Families Are Facing
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-[#17120B]">
            Three challenges that quietly affect student performance
          </h2>
          <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
            This website now tells a sharper story: first the problem, then the Kalika solution, and finally the scholarship opportunity that makes families want to take action.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {painPoints.map((item, index) => (
            <RevealOnScroll key={item.title} delayMs={index * 90} direction="up" className="h-full">
              <article
                className={`animated-card rounded-[2rem] p-6 sm:p-8 h-full flex flex-col ${
                  index === 0 ? 'bg-[#17120B] text-white' : 'bg-white text-[#17120B]'
                } shadow-sm`}
              >
                <p className={`text-sm uppercase tracking-[0.25em] ${index === 0 ? 'text-[#E7C98A]' : 'text-[#86663A]'}`}>
                  0{index + 1}
                </p>
                <h3 className="mt-6 text-2xl lg:text-3xl font-serif">{item.title}</h3>
                <p className={`mt-4 text-sm sm:text-base leading-relaxed ${index === 0 ? 'text-white/80' : 'text-gray-700'}`}>
                  {item.description}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
