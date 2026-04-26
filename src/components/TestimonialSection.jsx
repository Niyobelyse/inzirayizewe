const testimonials = [
  {
    id: 1,
    name: "Aline Mukamana",
    role: "Program Beneficiary",
    image: "images/aline.jpeg",
    text: "INZIRA YIZEWE helped me cope with stigma and emotional stress after becoming a young mother. The peer support and guidance made me feel understood and supported again.",
    rating: 5,
  },
  {
    id: 2,
    name: "Nadine Uwera",
    role: "Reintegrated Student",
    image: "images/nadine.jpeg",
    text: "Through INZIRA YIZEWE, I received guidance to return to school and rebuild my education journey. I now feel hopeful about my future again.",
    rating: 5,
  },
  {
    id: 3,
    name: "Claudine Ishimwe",
    role: "Skills Training Participant",
    image: "images/ishimwe.jpeg",
    text: "The skills training and mentorship gave me confidence to start small income activities. I am now more independent and able to support my child.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  let activePage = 0;

  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto">

      {/* Heading */}
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <h2 className="text-4xl font-bold text-gray-900 leading-tight">
            What Our Beneficiaries Say About INZIRA YIZEWE
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Real stories from adolescent mothers who are rebuilding their lives through mental health support, education reintegration, and empowerment.
          </p>
        </div>
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-3 gap-6 mt-16">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="border shadow-sm rounded-lg p-8 flex flex-col items-center text-center">
            
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-pink-300 p-1 mb-6">
              <img
                src={testimonial.image || "/placeholder.svg"}
                alt={testimonial.name}
                className="w-full h-full rounded-full object-cover"
              />
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-1">
              {testimonial.name}
            </h3>

            <p className="text-gray-500 mb-6">
              {testimonial.role}
            </p>

            <p className="text-gray-600 mb-6">
              {testimonial.text}
            </p>

            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-5 h-5 ${
                    i < testimonial.rating
                      ? "text-pink-400 fill-pink-400"
                      : "text-gray-200"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 .587l3.668 7.429 8.2 1.191-5.934 5.78 1.4 8.158L12 18.896l-7.334 3.849 1.4-8.158L.132 9.207l8.2-1.191L12 .587z" />
                </svg>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center mt-10 gap-2">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            className={`w-2.5 h-2.5 rounded-full ${
              activePage === index ? "bg-pink-500" : "bg-gray-200"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </section>
  );
}