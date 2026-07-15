'use client';

import Image from 'next/image';
import Link from 'next/link';
import RevealOnScroll from './RevealOnScroll';
import ParallaxImage from './ParallaxImage';
import { CourseInfo, phoneNumbers, whatsappNumber } from '../content';

interface CourseDetailContentProps {
  course: CourseInfo;
}

export default function CourseDetailContent({ course }: CourseDetailContentProps) {
  return (
    <section className="min-h-screen bg-white">
      {/* Hero Section — Split Layout */}
      <div className="min-h-[100svh] lg:h-screen flex flex-col lg:flex-row">
        {/* Left Panel — Course Info */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-8 lg:px-14 xl:px-20 2xl:px-32 py-16 sm:py-20 lg:py-8 bg-[#F8F4EC]">
          <div className="space-y-6 sm:space-y-8 max-w-xl">
            <RevealOnScroll direction="left">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#86663A] hover:text-[#17120B] transition-colors font-semibold"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                All Courses
              </Link>
            </RevealOnScroll>

            <RevealOnScroll delayMs={60}>
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-[#86663A] bg-white px-3 py-1.5 rounded-full border border-[#17120B]/10">
                {course.ageGroup}
              </span>
            </RevealOnScroll>

            <RevealOnScroll delayMs={120}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal leading-[0.95] tracking-tight text-[#17120B]">
                {course.title}
              </h1>
            </RevealOnScroll>

            <RevealOnScroll delayMs={200}>
              <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
                {course.description}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delayMs={280}>
              <div className="flex flex-wrap gap-3 text-sm sm:text-base">
                <Link
                  href="/#contact"
                  className="animated-button w-full sm:w-auto text-center border-2 border-black px-6 py-3 sm:px-8 hover:bg-black hover:text-white transition-colors duration-300"
                >
                  Enquire Now
                </Link>
                <a
                  href={`https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(`Hello Kalika Tuition, I am interested in ${course.title}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="animated-button w-full sm:w-auto text-center border-2 border-[#86663A] text-[#86663A] px-6 py-3 sm:px-8 hover:bg-[#86663A] hover:text-white transition-colors duration-300"
                >
                  WhatsApp Us
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Right Panel — Poster Image */}
        <div className="w-full lg:w-1/2 relative bg-[#17120B] mesh-glow">
          <div className="h-[45svh] lg:h-full relative">
            <ParallaxImage
              src={course.image}
              alt={course.alt}
              priority
              className="object-contain object-center p-6 sm:p-8 lg:p-10 transition-transform duration-700 ease-out hover:scale-[1.03]"
            />
          </div>
          <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 lg:bottom-12 lg:left-14 z-10">
            <div className="animated-card rounded-2xl bg-white/5 border border-white/10 backdrop-blur px-4 py-3">
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#E7C98A]">Course Poster</p>
              <p className="text-white text-sm font-medium mt-0.5">{course.title}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights Section */}
      <div className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll direction="up" className="max-w-2xl space-y-4 mb-12 sm:mb-16 text-center mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] font-semibold">
              What&apos;s Included
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal tracking-tight text-[#17120B]">
              COURSE HIGHLIGHTS
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {course.highlights.map((highlight, index) => (
              <RevealOnScroll key={index} delayMs={index * 80} direction="up">
                <div className="animated-card flex items-start gap-4 bg-[#FAF8F5] border border-[#17120B]/5 rounded-2xl p-5 sm:p-6">
                  <div className="shrink-0 w-10 h-10 rounded-full bg-[#17120B] flex items-center justify-center mt-0.5">
                    <svg className="w-5 h-5 text-[#E7C98A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-[#17120B] text-sm sm:text-base leading-relaxed font-medium">
                    {highlight}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* CTA / Enquiry Section */}
      <div className="py-16 sm:py-20 bg-[#17120B] mesh-glow">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealOnScroll direction="up" className="space-y-6">
            <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#E7C98A] font-semibold">
              Interested?
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-white">
              READY TO GET STARTED?
            </h2>
            <p className="text-white/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Admissions are open for {course.title}. Reach out to us for batch timings, fee details, or to book a free counselling session.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delayMs={120} direction="up" className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/#contact"
              className="animated-button animated-button-gold inline-flex items-center gap-2 border-2 border-[#E7C98A] text-[#E7C98A] px-8 py-3 text-sm font-medium transition-colors duration-300"
            >
              Apply for Admission
            </Link>
            <a
              href={`tel:${phoneNumbers[0]}`}
              className="animated-button animated-button-white inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-3 text-sm font-medium transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call: {phoneNumbers[0]}
            </a>
            <a
              href={`https://wa.me/91${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="animated-button inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 text-sm font-medium hover:bg-[#22c55e] transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp: {whatsappNumber}
            </a>
          </RevealOnScroll>

          <RevealOnScroll delayMs={180} className="mt-10">
            <p className="text-white/50 text-xs">
              Business Hours: Monday to Saturday, 4:00 PM to 7:00 PM
            </p>
          </RevealOnScroll>
        </div>
      </div>

      {/* Other Courses Carousel */}
      <div className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll direction="up" className="max-w-3xl space-y-4 mb-12 text-center mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] font-semibold">
              Explore More
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-normal tracking-tight text-[#17120B]">
              OTHER COURSES
            </h2>
          </RevealOnScroll>

          <OtherCoursesGrid currentId={course.id} />
        </div>
      </div>
    </section>
  );
}

import { courses } from '../content';

function OtherCoursesGrid({ currentId }: { currentId: string }) {
  const otherCourses = courses.filter((c) => c.id !== currentId);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {otherCourses.map((course, index) => (
        <RevealOnScroll key={course.id} delayMs={index * 70} direction="up">
          <Link
            href={`/services/${course.id}`}
            className="animated-card group block bg-white border border-[#17120B]/5 rounded-3xl overflow-hidden h-full hover:border-[#86663A]/20 transition-all shadow-sm"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EEE6]">
              <Image
                src={course.image}
                alt={course.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 sm:p-6 space-y-3">
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-[#86663A] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#17120B]/5">
                {course.ageGroup}
              </span>
              <h3 className="text-lg sm:text-xl font-serif font-medium text-[#17120B] group-hover:text-[#86663A] transition-colors">
                {course.title}
              </h3>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#86663A] uppercase tracking-wider pt-1 group-hover:gap-2 transition-all">
                View Course
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </div>
          </Link>
        </RevealOnScroll>
      ))}
    </div>
  );
}
