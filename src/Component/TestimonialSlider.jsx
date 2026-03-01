import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Amit Jain",
    image: "https://via.placeholder.com/100x100.png?text=Amit",
    rating: 5,
    feedback:
      "This service was amazing. The team was supportive and very responsive!"
  },
  {
    name: "John Doe",
    image: "https://via.placeholder.com/100x100.png?text=John",
    rating: 4,
    feedback: "Great experience! I would definitely recommend their work."
  },
  {
    name: "John Doe",
    image: "https://via.placeholder.com/100x100.png?text=John",
    rating: 4,
    feedback: "Great experience! I would definitely recommend their work."
  },
  {
    name: "John Doe",
    image: "https://via.placeholder.com/100x100.png?text=John",
    rating: 4,
    feedback: "Great experience! I would definitely recommend their work."
  },
  {
    name: "Jane Smith",
    image: "https://via.placeholder.com/100x100.png?text=Jane",
    rating: 5,
    feedback: "Exceptional quality and attention to detail. Loved it!"
  }
];

const TestimonialSlider = () => {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className=" py-16 min-h-[75vh] px-4 sm:px-10">
    

 <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-16 leading-tight">
        {/* <span className="bg-gradient-to-r from-blue-500 to-red-500 text-transparent bg-clip-text border-b-4 border-blue-400 pb-2"> */}
          What Our Clients Say
        {/* </span> */}
      </h2>

       
      {isClient && (
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="w-full max-w-7xl mx-auto"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white p-8 rounded-2xl shadow-xl h-full flex flex-col items-center text-center transition-transform duration-300 transform hover:scale-105 animate-fadeInUp">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-blue-400 shadow-md"
                />
                <h3 className="text-xl font-bold text-gray-800">{t.name}</h3>
                <div className="my-3 flex justify-center space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-yellow-400 text-lg ${
                        i < t.rating ? "animate-pulse" : "text-gray-300"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-md text-gray-600 italic leading-relaxed">
                  “{t.feedback}”
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </section>
  );
};

export default TestimonialSlider;
