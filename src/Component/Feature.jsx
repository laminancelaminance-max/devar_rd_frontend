// import React, { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import "swiper/css/free-mode";
// import { FreeMode, Pagination } from "swiper/modules";
// import { RxArrowTopRight } from "react-icons/rx";
// import { ServiceData } from "./constant/constant";

// const ActiveSlider = () => {
//   const [activeItem, setActiveItem] = useState(null);

//   const isVideo = (src) => src?.includes(".mp4") || src?.includes(".MP4");

//   return (
//     <div className="flex items-center justify-center flex-col py-10 relative">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//         <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 leading-tight">
//           Feature Project
//         </h2>
//         <p className="text-lg text-gray-500">Check out our latest works</p>
//       </div>

//       <Swiper
//         breakpoints={{
//           320: { slidesPerView: 1, spaceBetween: 10 },
//           480: { slidesPerView: 2, spaceBetween: 15 },
//           768: { slidesPerView: 3, spaceBetween: 20 },
//           1024: { slidesPerView: 4, spaceBetween: 25 },
//         }}
//         freeMode={true}
//         pagination={{ clickable: true }}
//         modules={[FreeMode, Pagination]}
//         className="w-full px-4 mt-10 max-w-[1200px]"
//       >
//         {ServiceData.map((item, index) => (
//           <SwiperSlide key={item.title}>
//             <div
//               onClick={() => setActiveItem(item)}
//               className="flex flex-col gap-6 mb-20 group relative shadow-lg text-white rounded-xl px-6 py-8 h-[250px] w-full lg:h-[400px] overflow-hidden cursor-pointer"
//             >
//               {/* Background video or image */}
//               {isVideo(item.videoSrc) ? (
//                 <video
//                   src={item.videoSrc}
//                   autoPlay
//                   muted
//                   loop
//                   playsInline
//                   className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//               ) : (
//                 <div
//                   className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
//                   style={{ backgroundImage: `url(${item.videoSrc})` }}
//                 />
//               )}

//               <div className="absolute inset-0 bg-black opacity-10 group-hover:opacity-50 transition-all duration-300" />
              
//               <RxArrowTopRight className="absolute bottom-5 left-5 w-[35px] h-[35px] text-white group-hover:text-blue-500 group-hover:rotate-45 duration-150 z-10" />
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Fullscreen Modal */}
//       {activeItem && (
//         <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
//           {/* Close Button */}
//           <button
//             onClick={() => setActiveItem(null)}
//             className="absolute top-4 right-4 text-white text-4xl font-bold z-50 hover:text-red-500 transition duration-300"
//             aria-label="Close"
//           >
//             &times;
//           </button>

//           <div className="max-w-4xl w-full flex flex-col items-center">
//             {isVideo(activeItem.videoSrc) ? (
//               <video
//                 src={activeItem.videoSrc}
//                 controls
//                 autoPlay
//                 className="rounded-xl w-full max-h-[80vh] object-contain shadow-lg"
//               />
//             ) : (
//               <img
//                 src={activeItem.videoSrc}
//                 alt={activeItem.title}
//                 className="rounded-xl w-full max-h-[80vh] object-contain shadow-lg"
//               />
//             )}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ActiveSlider;





import React, { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import { FreeMode, Pagination } from "swiper/modules";
import { RxArrowTopRight } from "react-icons/rx";
import { groupedData, categoryInfo } from "./constant/constant";

const ActiveSlider = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [loadedVideos, setLoadedVideos] = useState({});
  const videoRefs = useRef({});
  const categories = ["kitchen", "bathroom", "basement", "roof"]; // Changed from "rooftop" to "roof"

  const isVideo = (src) => src?.includes(".mp4") || src?.includes(".MP4") || src?.includes(".mov");

  // Handle video loading
  useEffect(() => {
    const handleVideoLoad = (id) => {
      setLoadedVideos(prev => ({ ...prev, [id]: true }));
    };

    // Set up video load listeners
    Object.keys(videoRefs.current).forEach(id => {
      const video = videoRefs.current[id];
      if (video && !loadedVideos[id]) {
        video.addEventListener('loadeddata', () => handleVideoLoad(id));
        video.load(); // Force load
      }
    });

    return () => {
      Object.keys(videoRefs.current).forEach(id => {
        const video = videoRefs.current[id];
        if (video) {
          video.removeEventListener('loadeddata', () => handleVideoLoad(id));
        }
      });
    };
  }, []);

  return (
    <div className="flex items-center justify-center flex-col py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 leading-tight">
          Feature Projects
        </h2>
        <p className="text-lg text-gray-500">Explore our latest works by category</p>
      </div>

      <div className="w-full px-4 mt-10 max-w-[1200px] space-y-16">
        {categories.map((category) => {
          const items = groupedData[category];
          const info = categoryInfo[category];
          
          return (
            <div key={category} className="mb-16">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${info.color}`}>
                  <info.icon className="text-white text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{info.title}</h3>
              </div>

              {/* Category Slider */}
              <Swiper
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 15 },
                  480: { slidesPerView: 2, spaceBetween: 20 },
                  768: { slidesPerView: 2, spaceBetween: 25 },
                  1024: { slidesPerView: 3, spaceBetween: 30 },
                  1280: { slidesPerView: 4, spaceBetween: 30 },
                }}
                freeMode={true}
                pagination={{ clickable: true }}
                modules={[FreeMode, Pagination]}
                className="w-full"
              >
                {items.map((item) => (
                  <SwiperSlide key={item.id || item.title}>
                    <div
                      onClick={() => setActiveItem(item)}
                      className="group relative shadow-xl rounded-xl overflow-hidden cursor-pointer"
                    >
                      {/* Background video - Larger container */}
                      <div className="relative h-[450px] w-full overflow-hidden">
                        {isVideo(item.videoSrc) ? (
                          <>
                            <video
                              ref={el => videoRefs.current[item.id || item.title] = el}
                              src={item.videoSrc}
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                                loadedVideos[item.id || item.title] ? 'opacity-100' : 'opacity-0'
                              }`}
                            />
                            {/* Loading placeholder */}
                            {!loadedVideos[item.id || item.title] && (
                              <div className="absolute inset-0 bg-gradient-to-r animate-pulse" />
                            )}
                          </>
                        ) : (
                          <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                            style={{ backgroundImage: `url(${item.videoSrc})` }}
                          />
                        )}
                        
                        {/* Dark overlay for better arrow visibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Arrow icon */}
                        <div className="absolute top-6 right-6 p-3 bg-black/40 backdrop-blur-sm rounded-full group-hover:bg-black/70 transition-all duration-300">
                          <RxArrowTopRight className="w-8 h-8 text-white group-hover:text-blue-400 group-hover:rotate-45 duration-300" />
                        </div>
                        
                        {/* Title at bottom */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
                          {/* <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4> */}
                          {/* <p className="text-gray-200 text-sm">{item.subtitle}</p> */}
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <div className="flex justify-between items-center mb-6 sticky top-0 bg-black/90 p-4 rounded-lg backdrop-blur-sm z-10">
              <div className="max-w-3xl">
                {/* <h3 className="text-3xl font-bold text-white mb-2">{activeItem.title}</h3> */}
                {/* <p className="text-gray-300 text-lg">{activeItem.subtitle}</p> */}
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="text-white text-5xl font-bold hover:text-red-500 transition duration-300 ml-4"
                aria-label="Close"
              >
                &times;
              </button>
            </div>

            {/* Video/Image Container */}
            <div className="relative bg-black rounded-xl p-1 mb-8">
              {isVideo(activeItem.videoSrc) ? (
                <video
                  src={activeItem.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="rounded-lg w-full h-auto max-h-[75vh] object-contain"
                />
              ) : (
                <img
                  src={activeItem.videoSrc}
                  alt={activeItem.title}
                  className="rounded-lg w-full h-auto max-h-[75vh] object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveSlider;