export default function OurVision() {
  return (
    <section id="mission" className="lg:min-h-screen lg:h-screen flex items-stretch bg-[#F5F5F5] lg:bg-transparent">
      <div className="w-full h-full flex flex-col lg:flex-row">
        {/* Left side - Black background with heading */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20 bg-black lg:bg-black">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal text-white leading-tight tracking-tight">
            OUR VISION
          </h2>
        </div>

        {/* Right side - Light background with content */}
        <div className="w-full lg:w-1/2 flex items-center justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-20 lg:bg-[#F5F5F5]">
          <div className="space-y-6 sm:space-y-8 max-w-xl">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">
              Driving Educational Excellence
            </h3>
            
            <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
              At Kalika Tuition, our mission is to facilitate seamless communication and collaboration in the educational sphere. We aim to empower educators, students, and parents by providing a user-friendly platform that enhances the teaching and learning process. Through our innovative technologies and visually appealing interfaces, we strive to create a supportive and enriching educational environment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
