'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { painPoints, scholarshipHighlights, solutions, courses } from '../content';
import RevealOnScroll from './RevealOnScroll';

export default function ServicesHero() {
  const [selectedCourseIndex, setSelectedCourseIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState(1);

  const openLightbox = (index: number) => {
    setSelectedCourseIndex(index);
    setZoomScale(1);
  };

  const closeLightbox = () => {
    setSelectedCourseIndex(null);
  };

  const zoomIn = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.min(prev + 0.25, 3));
  };

  const zoomOut = (e: React.MouseEvent) => {
    e.stopPropagation();
    setZoomScale(prev => Math.max(prev - 0.25, 0.75));
  };

  return (
    <section className="bg-white min-h-screen">
      {/* Upper Split Section: The Journey */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-[#17120B]/10">
        <div className="flex items-start justify-center px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-16 sm:py-24 bg-black">
          <RevealOnScroll direction="left" className="space-y-6 sm:space-y-8 max-w-xl lg:sticky lg:top-32">
            <p className="text-xs uppercase tracking-[0.35em] text-[#E7C98A]">
              Methodology & Philosophy
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal text-white leading-tight tracking-tight">
              HOW WE
              <br />
              TEACH
            </h1>

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              At Kalika Tuition, we believe that education is more than just memorizing facts. We identify student challenges, implement conceptual solutions, and create achievement milestones.
            </p>
          </RevealOnScroll>
        </div>

        <div className="flex flex-col justify-start px-4 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-16 sm:py-24 bg-[#F8F4EC] space-y-12 sm:space-y-16">
          <RevealOnScroll className="space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-[#17120B]/10">
            <h2 className="text-2xl sm:text-3xl font-serif text-[#17120B]">The Learning Journey</h2>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Families usually arrive with academic stress and uncertainty. Kalika addresses these issues at their root, introducing personal attention and concept-based learning.
            </p>
          </RevealOnScroll>

          {/* Pain Points */}
          <div className="space-y-10">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#86663A] font-semibold">01 / Understand the Challenges</h3>
            {painPoints.map((item, index) => (
              <RevealOnScroll key={item.title} delayMs={index * 50}>
                <div className="animated-card space-y-3 pb-6 border-b border-[#17120B]/5">
                  <h4 className="text-base sm:text-lg font-serif font-semibold text-[#17120B]">{item.title}</h4>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Solutions */}
          <div className="space-y-10">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#86663A] font-semibold">02 / Implement Our Solutions</h3>
            {solutions.map((item, index) => (
              <RevealOnScroll key={item.title} delayMs={index * 50}>
                <div className="animated-card space-y-3 pb-6 border-b border-[#17120B]/5">
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-base sm:text-lg font-serif font-semibold text-[#17120B]">{item.title}</h4>
                    <span className="text-xs uppercase tracking-widest text-[#86663A] font-semibold bg-white px-2 py-0.5 rounded border border-[#17120B]/10">{item.eyebrow}</span>
                  </div>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{item.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Hook / Scholarship */}
          <div className="space-y-6">
            <h3 className="text-xs uppercase tracking-[0.25em] text-[#86663A] font-semibold">03 / Reward & Opportunity</h3>
            <RevealOnScroll>
              <div className="animated-card bg-white border border-[#17120B]/10 rounded-3xl p-6 sm:p-8 space-y-4">
                <h4 className="text-xl font-serif font-semibold text-[#17120B]">{scholarshipHighlights[0].title}</h4>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{scholarshipHighlights[0].description}</p>
                <div className="pt-2">
                  <Link
                    href="/#contact"
                    className="inline-block text-xs font-semibold uppercase tracking-wider text-[#86663A] hover:text-black transition-colors"
                  >
                    Apply for scholarship batched →
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Lower Section: Our Programs Grid */}
      <div className="py-20 sm:py-28 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl space-y-4 mb-16 text-center mx-auto">
            <RevealOnScroll direction="up">
              <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#86663A] font-semibold">
                Explore Our Offerings
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-[#17120B] mt-2">
                ACADEMIC & BRAIN SKILLS BATCHES
              </h2>
              <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto mt-3">
                Click on any course card to view the official poster, benefits, and schedule details directly from our marketing flyers.
              </p>
            </RevealOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course, index) => (
              <RevealOnScroll key={course.id} delayMs={index * 60} direction="up" className="h-full">
                <div 
                  className="animated-card bg-white border border-[#17120B]/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between h-full group hover:border-[#86663A]/20 transition-all shadow-sm"
                >
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#86663A] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#17120B]/5">
                        {course.ageGroup}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-serif font-medium text-[#17120B] group-hover:text-[#86663A] transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Highlights bullet list */}
                    <ul className="space-y-2.5 pt-2">
                      {course.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                          <svg className="w-4 h-4 text-[#86663A] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 mt-auto">
                    <button
                      onClick={() => openLightbox(index)}
                      className="w-full animated-button py-3 text-center border border-[#17120B] text-[#17120B] hover:bg-[#17120B] hover:text-white transition-all text-xs font-semibold uppercase tracking-wider rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Campaign Poster
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

        </div>
      </div>

      {/* Dynamic Lightbox for Course Flyers */}
      {selectedCourseIndex !== null && courses[selectedCourseIndex] && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4 backdrop-blur-md transition-all duration-300"
          onClick={closeLightbox}
        >
          {/* Controls Bar */}
          <div className="absolute top-4 right-4 flex items-center gap-3 z-50">
            <button
              onClick={zoomOut}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors flex items-center justify-center"
              title="Zoom Out"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
              </svg>
            </button>
            <button
              onClick={zoomIn}
              className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors flex items-center justify-center"
              title="Zoom In"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
              </svg>
            </button>
            <button
              onClick={closeLightbox}
              className="p-3 bg-white/15 hover:bg-white/25 text-white rounded-full transition-colors flex items-center justify-center"
              title="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Flyer Image Zoom Wrapper */}
          <div
            className="relative w-full max-w-2xl aspect-[3/4] transition-transform duration-200 flex items-center justify-center"
            style={{ transform: `scale(${zoomScale})` }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={courses[selectedCourseIndex].image}
              alt={courses[selectedCourseIndex].alt}
              fill
              sizes="(max-w-1024px) 100vw, 75vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-6 left-0 right-0 text-center text-white px-6 pointer-events-none">
            <h4 className="text-lg font-serif font-medium">{courses[selectedCourseIndex].title}</h4>
            <p className="text-xs text-gray-400 mt-1">{courses[selectedCourseIndex].ageGroup}</p>
          </div>
        </div>
      )}
    </section>
  );
}
