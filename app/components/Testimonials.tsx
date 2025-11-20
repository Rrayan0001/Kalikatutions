export default function Testimonials() {
  const testimonials = [
    {
      quote: "Kalika Tuition's educational platform has truly transformed the way I teach. The interactive features, user-friendly design, and smooth interface make it a joy to use!",
      author: "Priya Sharma, Teacher"
    },
    {
      quote: "As a parent, I value the clear communication and openness offered by Kalika Tuition. It has enhanced my engagement in my child's learning process.",
      author: "Rajesh Kumar, Parent"
    },
    {
      quote: "The Class Connect Hub has been a game-changer for our school. It has streamlined our processes and improved collaboration among teachers, students, and parents.",
      author: "Dr. Anjali Mehta, Principal"
    }
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 xl:py-28 bg-[#E8F3F1]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-normal mb-10 sm:mb-12 lg:mb-16 xl:mb-20 tracking-tight">
          TESTIMONIALS
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="space-y-4 sm:space-y-6">
              <p className="text-gray-800 text-sm sm:text-base lg:text-lg leading-relaxed">
                "{testimonial.quote}"
              </p>
              <p className="text-gray-900 text-xs sm:text-sm lg:text-base font-medium">
                {testimonial.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
