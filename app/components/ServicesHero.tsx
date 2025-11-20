export default function ServicesHero() {
  return (
    <section className="min-h-screen lg:min-h-[150vh] pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen lg:min-h-[150vh]">
        {/* Left side - Black background with heading */}
        <div className="flex items-start justify-center px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-24 bg-black">
          <div className="space-y-6 sm:space-y-8 max-w-xl lg:sticky lg:top-32">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-serif font-normal text-white leading-tight tracking-tight">
              SERVICES
            </h1>
            
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed">
              Discover our innovative services tailored to enhance communication and collaboration among teachers, students, and parents.
            </p>
          </div>
        </div>

        {/* Right side - Light background with services list */}
        <div className="flex flex-col justify-start px-6 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 py-12 sm:py-16 lg:py-24 bg-[#F5F5F5] space-y-10 sm:space-y-12 lg:space-y-16 xl:space-y-20">
          {/* Introduction */}
          <div className="space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
            <p className="text-gray-800 text-base sm:text-lg lg:text-xl leading-relaxed">
              Our platform offers interactive lesson plans, video conferencing tools, and assignment trackers, creating an immersive learning environment for all users.
            </p>
          </div>

          {/* Interactive Tools */}
          <div className="space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                Interactive<br />Tools
              </h3>
              <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                Lesson Plans
              </h4>
            </div>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Empower your teaching with our interactive lesson plans, designed to engage students and facilitate effective learning experiences.
            </p>
          </div>

          {/* Video Conferencing */}
          <div className="space-y-4 sm:space-y-6 pb-6 sm:pb-8 border-b border-gray-300">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                Video<br />Conferencing
              </h3>
              <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                Assignment Trackers
              </h4>
            </div>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Stay organized and track student progress seamlessly with our assignment trackers, ensuring a smooth learning journey both in and outside the classroom.
            </p>
          </div>

          {/* User-Friendly Interface */}
          <div className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              <h3 className="text-sm sm:text-base lg:text-lg font-normal">
                User-Friendly<br />Interface
              </h3>
              <h4 className="text-sm sm:text-base lg:text-lg font-normal">
                Efficient Navigation
              </h4>
            </div>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed">
              Our platform boasts a user-friendly interface and efficient navigation features, allowing users to access resources quickly and effortlessly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
