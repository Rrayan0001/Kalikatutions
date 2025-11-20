import Image from 'next/image';

export default function ImageSection() {
  return (
    <section className="bg-white">
      {/* Heading Section */}
      <div className="py-12 lg:py-16 xl:py-20 px-6 sm:px-12 lg:px-20 xl:px-32">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif font-normal leading-tight">
          OUR OFFERED<br />SERVICES
        </h2>
      </div>

      {/* Interactive Service */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[40vh] lg:min-h-[50vh]">
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-32 py-8 lg:py-12">
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">Interactive</h3>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md">
              Engage in interactive lesson plans and activities to enhance learning experiences and foster creativity.
            </p>
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[350px] lg:h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80"
            alt="Teacher and student learning interactively"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* Communication Service */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[40vh] lg:min-h-[50vh]">
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-32 py-8 lg:py-12">
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">Communication</h3>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md">
              Utilize video conferencing tools to connect educators, students, and parents in real-time interactions.
            </p>
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[350px] lg:h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1516534775068-ba3e7458af70?w=1200&q=80"
            alt="Student learning with technology"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>

      {/* Tracking Service */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[40vh] lg:min-h-[50vh]">
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-32 py-8 lg:py-12">
          <div className="space-y-4 lg:space-y-6">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-normal">Tracking</h3>
            <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md">
              Efficiently manage assignments and track progress with advanced trackers, ensuring a smooth learning process.
            </p>
          </div>
        </div>

        <div className="relative h-[300px] sm:h-[350px] lg:h-full w-full">
          <Image
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
            alt="Students tracking progress"
            fill
            className="object-cover"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
