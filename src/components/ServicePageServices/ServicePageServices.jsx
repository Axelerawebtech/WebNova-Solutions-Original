import React, { useState, useEffect } from "react";
import {
  Search,
  ThumbsUp,
  Mail,
  FileText,
  Monitor,
  DollarSign,
  BarChart,
  Briefcase,
} from "lucide-react";

const servicesData = [
  {
    _id: "1",
    title: "SEO",
    icon: <Search size={40} />,
    image: "./services-img-5.jpg",
    brief:
      "High search rankings are crucial for business success, as visibility increases...",
    fullDescription:
      "High search rankings are crucial for business success, as visibility increases the chances of attracting customers. Be ready to show up at every opportunity with our SEO solutions",
  },
  {
    _id: "2",
    title: "Web Development",
    icon: <Monitor size={40} />,
    image: "/services-img-2.jpg",
    brief:
      "A well-designed website enhances brand visibility, creates a strong first impression.....",
    fullDescription:
      "A well-designed website enhances brand visibility, creates a strong first impression, and converts visitors into loyal customers. A website can be more than an information hub—it can serve as a customer engagement tool or a sales funnel for your business.",
  },
  {
    _id: "3",
    title: "Analytics",
    icon: <BarChart size={40} />,
    image: "/services-img-3.jpg",
    brief:
      "Analytics provides data-driven insights to measure, track, and optimize business performance. Unlock..",
    fullDescription:
      "Analytics provides data-driven insights to measure, track, and optimize business performance. Unlock the power of data to drive smarter decisions and accelerate growth with actionable insights.",
  },
  {
    _id: "4",
    title: "Social Media Marketing",
    icon: <ThumbsUp size={40} />,
    image: "/services-img-4.jpg",
    brief:
      "An effective social media strategy helps attract new customers, engage...",
    fullDescription:
      "An effective social media strategy helps attract new customers, engage them with valuable content, and build loyal followers. With the right approach, social media simplifies customer relationship management and drives business growth.",
  },
  {
    _id: "5",
    title: "Digital Advertising",
    icon: <DollarSign size={40} />,
    image: "/services-img-1.jpg",
    brief:
      "Targeted ads effectively boost visibility, engagement, and sales, even for businesses ...",
    fullDescription:
      "Targeted ads effectively boost visibility, engagement, and sales, even for businesses with tight budgets. Advertise with us and see visible and long-term results.",
  },
];

const ServicePageServices = () => {
  const [flippedId, setFlippedId] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 1024);
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const toggleFlip = (id) => {
    if (isMobile) {
      setFlippedId((prev) => (prev === id ? null : id));
    }
  };

  return (
    <div className="bg-[#a3d9ff] min-h-screen py-20 px-4 sm:px-6 lg:px-8 pt-28">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-[#267860]">
        Our Services
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-center">
        {servicesData.map((service) => (
          <div
            key={service._id}
            className={`[perspective:1000px] w-full h-[260px] md:h-[300px] xl:h-[340px] max-w-[680px] mx-auto relative`}
            onClick={() => toggleFlip(service._id)}
          >
            <div
              className={`relative w-full h-full transition-transform duration-700 preserve-3d ${
                isMobile
                  ? flippedId === service._id
                    ? "rotate-y-180"
                    : ""
                  : "group hover:rotate-y-180"
              }`}
            >
              {/* Front Side */}
              <div className="absolute w-full h-full bg-[#1462A7] text-white flex flex-col items-center justify-center card-face rounded-xl overflow-hidden shadow-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0  bg-opacity-30 flex items-end justify-center">
                  <h3 className="text-[#e86100] text-lg font-semibold p-4">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Back Side */}
              <div className="absolute w-full h-full bg-[#f6eabe] text-[#192B3A] rotate-y-180 flex flex-col justify-center text-center px-6 py-4 card-face rounded-xl shadow-lg">
                <p className="text-md font-semibold mb-2">{service.title}</p>
                <p className="text-sm">{service.fullDescription}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicePageServices;
