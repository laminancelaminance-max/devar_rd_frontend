import React from "react";
import img1 from "../assets/v2.png";
import img2 from "../assets/v1.png";
import img3 from "../assets/v6.png";
import img4 from "../assets/v5.png";

const team = [
  {
    name: "Vivek Dubey",
    role: "Founder & CEO",
    image: img1,
    description:
      "Visionary leader overseeing all aspects of renovation projects—from planning to execution. With years of industry experience, he ensures every bathroom and basement transformation exceeds client expectations.",
  },
  // {
  //   name: "Pranay Raj",
  //   role: "Project Manager",
  //   image: img2,
  //   description:
  //     "Manages on-site teams, timelines, and client communication to deliver seamless and timely renovations. Pranay ensures every detail aligns with your dream design.",
  // },
  // {
  //   name: "Sasi Kumar",
  //   role: "Video Editor & Media Specialist",
  //   image: img3,
  //   description:
  //     "Creates engaging before-and-after renovation videos and project highlights. His work showcases our craftsmanship and inspires future clients.",
  // },
  {
    name: "Amit Jain",
    role: "Web Developer & Digital Lead",
    image: img4,
    description:
      "Builds and maintains our online presence. Amit ensures clients can easily explore services, view past projects, and connect with our renovation experts through a seamless digital experience.",
  },
];

const TeamSection = () => {
  return (
    <section className="bg-gradient-to-br from-indigo-100 via-blue-100 to-red-100 py-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-20">
          Meet Our Team
        </h2>
        <div className="grid gap-20">
          {team.map((member, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 !== 0 ? "md:flex-row-reverse" : "md:flex-row"
              } items-center gap-8 group transition duration-700 ease-in-out`}
            >
              {/* Image */}
              <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-lg transform group-hover:scale-105 transition duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Text */}
              <div className="bg-white/80 backdrop-blur-md shadow-xl p-6 md:p-10 rounded-2xl w-full md:w-2/3 text-center md:text-left transform group-hover:scale-[1.02] transition duration-500">
                <h3 className="text-2xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-red-600 font-medium text-lg">{member.role}</p>
                <p className="text-gray-600 mt-3 text-base leading-relaxed">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
