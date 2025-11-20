import Link from 'next/link';
import ParallaxImage from './ParallaxImage';

export default function AboutHero() {
  return (
    <section className="min-h-screen lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row pt-20">
        {/* Left side - Content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20 lg:bg-[#F5F5F5]">
          <div className="space-y-6 sm:space-y-8 max-w-xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal leading-tight tracking-tight">
              EMPOWERING<br />EDUCATION
            </h1>
            
            <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
              Kalika Tuition is dedicated to revolutionizing education through innovative digital solutions. Our platform fosters effective communication and collaboration among teachers, students, and parents. By utilizing cutting-edge educational technologies, such as interactive lesson plans and video conferencing tools, we create an engaging learning environment that empowers educators and enhances the overall learning experience.
            </p>

            <Link 
              href="#mission"
              className="inline-block border-2 border-black px-8 py-3 text-sm lg:text-base hover:bg-black hover:text-white transition-colors duration-300"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Right side - Image with Parallax */}
        <div className="relative w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-full">
          <ParallaxImage
            src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200&q=80"
            alt="Student studying and reading"
            priority
          />
        </div>
      </div>
    </section>
  );
}
