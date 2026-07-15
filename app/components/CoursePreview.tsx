import Image from 'next/image';
import Link from 'next/link';
import RevealOnScroll from './RevealOnScroll';
import { courses } from '../content';

export default function CoursePreview() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" className="max-w-3xl space-y-4 mb-12 sm:mb-16 text-center mx-auto">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] font-semibold">
            What We Offer
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-[#17120B]">
            ACADEMIC &amp; BRAIN SKILLS BATCHES
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto">
            Explore our range of courses designed to build confidence, sharpen minds, and unlock every child&apos;s potential.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {courses.map((course, index) => (
            <RevealOnScroll key={course.id} delayMs={index * 70} direction="up" className="h-full">
              <Link
                href={`/services/${course.id}`}
                className="animated-card group flex flex-col bg-white border border-[#17120B]/5 rounded-3xl overflow-hidden h-full hover:border-[#86663A]/20 transition-all shadow-sm"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEE6] shrink-0">
                  <Image
                    src={course.image}
                    alt={course.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-[#86663A] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#17120B]/5">
                      {course.ageGroup}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-medium text-[#17120B] group-hover:text-[#86663A] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed line-clamp-2">
                      {course.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#86663A] uppercase tracking-wider pt-4 group-hover:gap-2 transition-all">
                    Learn More
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll direction="up" className="mt-10 sm:mt-12 text-center">
          <Link
            href="/services"
            className="animated-button inline-flex items-center gap-2 border-2 border-black px-8 py-3 text-sm font-medium hover:bg-black hover:text-white transition-colors duration-300"
          >
            View All Courses
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
