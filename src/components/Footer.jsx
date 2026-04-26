import React from "react";

export default function Footer() {
  return (
    <footer
      className="relative text-white py-12 px-6"
      style={{
        backgroundImage: "url('images/girls.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black opacity-80"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* About */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-pink-500">About INZIRA YIZEWE</h3>
            <p>
              INZIRA YIZEWE is a hybrid support system empowering adolescent mothers in Rwanda
              through mental health support, education reintegration, mentorship, and skills development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-pink-500">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "About Us", "Solutions", "Impact", "Contact"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="hover:text-pink-500">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-pink-500">Get In Touch</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span>Kigali, Rwanda</span>
              </div>

              <div className="flex items-center space-x-2">
                <span>+250786769456</span>
              </div>

              <div className="flex items-center space-x-2">
                <a href="mailto:b.niyonseng@alustudent.com" className="hover:text-pink-500">
                  b.niyonseng@alustudent.com
                </a>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-pink-500">Stay Updated</h3>
            <p>
              Subscribe to receive updates on programs supporting adolescent mothers in Rwanda.
            </p>

            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full bg-transparent border border-gray-700 px-4 py-2 rounded focus:outline-none focus:border-pink-500 mt-2"
            />

            <button className="bg-pink-500 hover:bg-pink-600 text-white w-full px-4 py-2 mt-4 rounded-lg">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-6 mt-8 flex flex-col md:flex-row justify-between items-center">
          <p>© 2025 INZIRA YIZEWE. All Rights Reserved.</p>

          <div className="flex space-x-4 mt-4 md:mt-0">
            {["Twitter", "Facebook", "LinkedIn", "Email"].map((platform, index) => (
              <a key={index} href="#" className="hover:text-pink-500">
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}