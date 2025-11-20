'use client';

import { useState } from 'react';
import ParallaxImage from './ParallaxImage';

export default function MeetOurTeam() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const teamMembers = [
    {
      name: 'Raj Patel',
      role: 'Head of Technology',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80'
    },
    {
      name: 'Priya Sharma',
      role: 'Lead Educator',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80'
    },
    {
      name: 'Amit Kumar',
      role: 'Product Manager',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80'
    }
  ];

  return (
    <section className="min-h-screen lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row">
        {/* Left side - Light background with heading */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20 lg:bg-[#F5F5F5]">
          <div className="space-y-6 sm:space-y-8 max-w-xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal leading-tight tracking-tight">
              MEET OUR<br />TEAM
            </h2>
            
            <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
              Our diverse team is passionate about transforming education and fostering meaningful connections. Get to know the faces behind Kalika Tuition.
            </p>
          </div>
        </div>

        {/* Right side - Black background with team member carousel */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20 bg-black">
          <div className="max-w-sm w-full">
            {/* Team Member Image */}
            <div className="relative w-full h-[350px] sm:h-[400px] lg:h-auto lg:aspect-[3/4] mb-6 sm:mb-8 bg-[#4A9B8E] overflow-hidden">
              <ParallaxImage
                src={teamMembers[currentSlide].image}
                alt={teamMembers[currentSlide].name}
              />
            </div>

            {/* Team Member Info */}
            <div className="text-white space-y-2 mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">
                {teamMembers[currentSlide].name}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">
                {teamMembers[currentSlide].role}
              </p>
            </div>

            {/* Carousel Dots */}
            <div className="flex gap-3 justify-center lg:justify-start">
              {teamMembers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-white' : 'bg-gray-600'
                  }`}
                  aria-label={`View team member ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
