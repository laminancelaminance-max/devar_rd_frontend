import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="bg-gradient-to-br from-slate-50 to-slate-200 text-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-16 leading-tight">
          Get in Touch
       
      </h2>


        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
         <div className="space-y-6 animate-fade-in flex flex-col items-center text-center">
  {/* Address */}
  <div className="flex items-start gap-4 max-w-md w-full">
    <span className="text-3xl">📍</span>
    <div className="text-left">
      <h4 className="text-xl font-semibold mb-1">Address:</h4>
      <p className="text-gray-700">418 NJ-23, Franklin, NJ 07416</p>
    </div>
  </div>

  {/* Schedule */}
  <div className="flex items-start gap-4 max-w-md w-full">
    <span className="text-3xl">🕒</span>
    <div className="text-left">
      <h4 className="text-xl font-semibold mb-1">Schedule:</h4>
      <p>Mon–Fri: 10:00 AM – 5:00 PM</p>
      <p>Saturday: 10:00 AM – 2:00 PM</p>
      <p>Sunday: Closed</p>
    </div>
  </div>

  {/* Phone */}
  <div className="flex items-start gap-4 max-w-md w-full">
    <span className="text-3xl">📞</span>
    <div className="text-left">
      <h4 className="text-xl font-semibold mb-1">Phone:</h4>
      <a
        href="tel:+18624506069"
        className="text-blue-600 hover:underline font-medium"
      >
        +1 862-450-6069
      </a>
    </div>
  </div>

  {/* Email */}
  <div className="flex items-start gap-4 max-w-md w-full">
    <span className="text-3xl">✉️</span>
    <div className="text-left">
      <h4 className="text-xl font-semibold mb-1">Email:</h4>
      <a
        href="mailto:admin@devarrd.com"
        className="text-blue-600 hover:underline font-medium"
      >
        admin@devarrd.com
      </a>
    </div>
  </div>
</div>


          {/* Google Map */}
          <div className="w-full h-[300px] rounded-lg shadow-lg overflow-hidden animate-fade-in delay-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3045.208605676215!2d-74.5833983!3d41.1262781!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c3c3de543fc8b5%3A0xe6f85a746e0a8a4e!2s418%20NJ-23%2C%20Franklin%2C%20NJ%2007416%2C%20USA!5e0!3m2!1sen!2sin!4v1688888888888!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DEVAR RD Office Map"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 mt-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-blue-400 transition-all duration-300">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-blue-400 transition-all duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-blue-400 transition-all duration-300">
              <FaTwitter />
            </a>
          </div>
          <p className="text-sm text-gray-400 text-center sm:text-right">
            &copy; {new Date().getFullYear()} <strong>DEVARRD</strong> — All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  );
};

export default ContactSection;
