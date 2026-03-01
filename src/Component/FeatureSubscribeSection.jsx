import React from "react";
import img1 from "../assets/devar.png";

const features = [
  {
    title: "Custom Design",
    desc: "Tailored to your needs with precision and care.",
    icon: "🛠️",
  },
  {
    title: "Quality Materials",
    desc: "Built with the highest-grade materials for durability.",
    icon: "🧰",
  },
  {
    title: "Fast Installation",
    desc: "Quick and efficient service, saving your time.",
    icon: "🚚",
  },
  {
    title: "Support",
    desc: "24/7 customer support for all your queries.",
    icon: "🎧",
  },
];

const FeatureSatisfactionSection = () => {
  return (
    <section className="bg-gradient-to-br from-indigo-100 via-blue-100 to-pink-100 py-16 px-4 sm:px-8 lg:px-16">
      {/* Title */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 leading-snug">
        Extremely High Standard of Customer Satisfaction
      </h2>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Left: Feature Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-1/2">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-orange-50 rounded-xl shadow-md p-6 sm:p-8 transition-transform hover:scale-[1.03] hover:shadow-lg"
            >
              <div className="text-4xl text-orange-600 mb-4">{feature.icon}</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-700 text-sm sm:text-base">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Right: Character Image */}
        <div className="w-full lg:w-1/2 flex justify-center items-center">
          <div className="rounded-full bg-white/20 p-4 sm:p-6 md:p-8">
            <img
              src={img1}
              alt="Character"
              className="w-4/5 sm:w-72 md:w-80 lg:w-96 h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSatisfactionSection;
