import ParallaxImage from './ParallaxImage';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen lg:h-screen flex items-stretch">
      <div className="w-full h-full flex flex-col lg:flex-row pt-20">
        {/* Left side - Image (Full height, no padding) */}
        <div className="relative w-full lg:w-1/2 h-[50vh] lg:h-full bg-[#9DB5A5]">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=1200&q=80"
            alt="Indian teacher teaching student"
            priority
          />
        </div>

        {/* Right side - Content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 lg:px-16 xl:px-24 bg-white">
          <div className="space-y-6 lg:space-y-8 max-w-xl">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-serif font-normal leading-none tracking-tight">
              ENGAGE<br />NOW
            </h1>
            
            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 relative overflow-hidden">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80"
                alt="Indian classroom environment"
              />
            </div>

            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Experience a new era in education with our advanced digital platform. Join us in revolutionizing the way teachers, students, and parents collaborate and communicate.
            </p>

            <button className="border-2 border-black px-6 py-2.5 sm:px-8 sm:py-3 text-sm lg:text-base hover:bg-black hover:text-white transition-colors duration-300">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
