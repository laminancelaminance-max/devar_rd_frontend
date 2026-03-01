import React, { useState } from 'react';


export default function AboutUs() {
  const [showModal, setShowModal] = useState(false);

  return (
    <section className="relative py-20 px-4 sm:px-8 md:px-16 overflow-hidden bg-cover bg-center bg-no-repeat">
      {/* Title */}
      <h2 className="relative z-10 text-xl sm:text-2xl md:text-3xl font-bold text-center mb-16 leading-tight">
        About Us
      </h2>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="w-full lg:w-1/2 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-blue-100 animate-fade-in">
          <p className="text-gray-700 text-lg sm:text-xl md:text-xl leading-relaxed font-medium">
            From rejuvenating spa-style bathrooms to fully personalized kitchens and basement transformations,
            we create spaces that reflect your lifestyle and elevate your home.
            <br /><br />
            Our design team blends function, innovation, and aesthetics to craft luxurious bathrooms,
            modern kitchens, and multipurpose basements — where every detail is customized for comfort and creativity.
          </p>
        </div>

        {/* Video Thumbnail */}
        <div
          className="w-full lg:w-1/2 animate-zoom-in cursor-pointer"
          onClick={() => setShowModal(true)}
        >
          <div className="relative w-full pt-[56.25%] rounded-2xl overflow-hidden shadow-2xl border-4 border-blue-200">
            <video
              src="https://res.cloudinary.com/dbelveonz/video/upload/v1772347942/vid7_chvyas.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          {/* Close Button */}
          <button
            onClick={() => setShowModal(false)}
            className="absolute top-4 right-6 text-white text-4xl font-bold z-50 hover:text-red-500 transition duration-300"
            aria-label="Close"
          >
            &times;
          </button>

          {/* Fullscreen Video */}
          <div className="w-full max-w-4xl relative">
            <div className="pt-[56.25%] relative rounded-lg overflow-hidden">
              <video
                src="https://res.cloudinary.com/dbelveonz/video/upload/v1772347942/vid7_chvyas.mp4"
                controls
                autoPlay
                className="absolute top-0 left-0 w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
