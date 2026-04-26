export default function InziraYizeweStory() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">

        {/* Text Section */}
        <div className="w-full md:w-1/2 space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-[#ff69b4]">
            The Story Behind
          </h2>

          <h3 className="text-4xl md:text-5xl font-bold text-black">
            “INZIRA YIZEWE”
          </h3>

          <p className="text-gray-800 text-lg">
            INZIRA YIZEWE was created in response to the growing challenge of adolescent pregnancy in Rwanda
            and its impact on education, mental health, and future opportunities.
            <br /><br />
            Many young mothers face school dropout, stigma, emotional distress, and limited access to support systems.
            Research shows that most teen mothers experience negative academic outcomes, yet existing systems mainly focus on prevention
            and overlook recovery and reintegration.
            <br /><br />
            INZIRA YIZEWE means “A Trusted Path”, a pathway that helps adolescent mothers recover emotionally,
            return to school, gain life skills, and rebuild their futures through a combination of digital support,
            peer mentorship, family engagement, and skills development.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2">
          <div className="rounded-[40px] overflow-hidden">
            <img
              src="images/girls.webp"
              alt="INZIRA YIZEWE supporting adolescent mothers in Rwanda"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}