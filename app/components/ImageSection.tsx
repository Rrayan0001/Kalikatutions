import ParallaxImage from './ParallaxImage';
import RevealOnScroll from './RevealOnScroll';
import { solutions } from '../content';

export default function ImageSection() {
  return (
    <section className="bg-white">
      <RevealOnScroll className="py-12 sm:py-14 lg:py-18 xl:py-20 px-4 sm:px-12 lg:px-20 xl:px-32">
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] mb-4">
          The Kalika Experience
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-normal leading-tight text-[#17120B]">
          THE RIGHT SUPPORT
          <br />
          CHANGES EVERYTHING
        </h2>
      </RevealOnScroll>

      {solutions.map((solution, index) => (
        <div
          key={solution.title}
          className="grid grid-cols-1 lg:grid-cols-2 min-h-[46vh] lg:min-h-[56vh]"
        >
          <RevealOnScroll
            direction={index % 2 === 0 ? 'left' : 'right'}
          className={`flex flex-col justify-center px-4 sm:px-12 lg:px-20 xl:px-32 py-9 sm:py-10 lg:py-14 ${
              index % 2 === 0 ? 'bg-[#FAF6EE]' : 'bg-[#17120B] text-white lg:order-2'
            }`}
          >
            <div className="space-y-4 lg:space-y-6 max-w-xl">
              <p className={`text-sm uppercase tracking-[0.25em] ${index % 2 === 0 ? 'text-[#86663A]' : 'text-[#E7C98A]'}`}>
                {solution.eyebrow}
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal">
                {solution.title}
              </h3>
              <p className={`${index % 2 === 0 ? 'text-gray-700' : 'text-white/80'} text-sm sm:text-base lg:text-lg leading-relaxed max-w-md`}>
                {solution.description}
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll
            direction={index % 2 === 0 ? 'right' : 'left'}
            className={`relative h-[300px] sm:h-[350px] lg:h-full w-full ${index % 2 === 0 ? '' : 'lg:order-1'}`}
          >
            <div className="animated-panel h-full w-full overflow-hidden">
              <ParallaxImage
                src={solution.image}
                alt={solution.alt}
                className={`${solution.imageClassName} transition-transform duration-700 ease-out hover:scale-[1.05]`}
              />
            </div>
          </RevealOnScroll>
        </div>
      ))}
    </section>
  );
}
