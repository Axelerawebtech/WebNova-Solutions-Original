import React, { useState } from "react";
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
import "./Headertwo.css";

const Headertwo = () => {
  const [flippedId, setFlippedId] = useState(null);

  const toggleFlip = (id) => {
    setFlippedId(prev => (prev === id ? null : id));
  };

  const services = [
    {
      _id: 1,
      name: "SEO Optimization",
      icon: <Search size={40} />,
      sub_text: "Do you want your business to appear at the top of your customer’s search results?",
      description: "We can help you stay ahead of competitors by securing top search rankings. Let us boost your digital presence and maximize business opportunities.",
    },
    {
      _id: 2,
      name: "Social Media Marketing",
      icon: <ThumbsUp size={40} />,
      sub_text: "Want to engage with your existing customers while attracting new ones?",
      description: "We can help you do that while building an effective sales funnel through the creative content we will design just for your business.",
    },
    {
      _id: 3,
      name: "Reputation Management",
      icon: <Mail size={40} />,
      sub_text: "Having a good reputation in the market is vital to having a successful business.",
      description: "Negative and unanswered reviews will decrease your customers’ trust and impair new business opportunities. We can and WILL help you build a stellar market reputation.",
    },
    {
      _id: 4,
      name: "Listing",
      icon: <FileText size={40} />,
      sub_text: "Your business listings must be present across the web so that your current and future customers can find you the second they need your services.",
      description: "We create, manage, and update your business listings to ensure you never miss golden opportunities.",
    },
    {
      _id: 5,
      name: "Web Development",
      icon: <Monitor size={40} />,
      sub_text: "Does your website bring in business?",
      description: "If not, let us build you a website that not only brings you business but helps achieve your goals at a pace you are most comfortable with.",
    },
    {
      _id: 6,
      name: "Digital Advertising",
      icon: <DollarSign size={40} />,
      sub_text: "Digital ads are a great way of putting your company on everyone’s radar.",
      description: "We custom-create ad campaigns for our clients to help them sell and fulfill their goals without exhausting their budget. We can do the same for you!",
    },
    {
      _id: 7,
      name: "Analytics",
      icon: <BarChart size={40} />,
      sub_text: "Want us to Study Data for You?",
      description: "Gain a competitive edge with data-driven insights. Let us optimize your analytics to enhance decision-making and drive business growth",
    },
    {
      _id: 8,
      name: "Consulting Services",
      icon: <Briefcase size={40} />,
      sub_text: "Need expert guidance to refine your marketing strategy?",
      description: "Our consultants work with you to create tailored strategies that align with your vision and deliver real, measurable results. Let’s elevate your business together.",
    },
  ];

  return (
    <section className="px-4 py-12 md:px-12 lg:px-24 bg-white text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#1462A7]">
        Discover Marketing Strategies That Fuel Sustainable Growth
      </h2>
      <p className="text-[#1462A7] max-w-3xl mx-auto mb-12">
        Don’t settle for marketing solutions that “work.” Discover marketing solutions that help your business accelerate to the next level the way YOU want it to.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service) => (
          <div
            key={service._id}
            className="[perspective:1000px] group w-full max-w-sm mx-auto h-[400px] relative"
            onClick={() => toggleFlip(service._id)}
          >
            <div
              className={`relative w-full h-full duration-700 transform-style preserve-3d ${
                flippedId === service._id ? "rotate-y-180" : ""
              } group-hover:rotate-y-180`}
            >
              {/* Front Side */}
              <div className="absolute w-full h-full bg-[#1462A7] text-white flex flex-col items-center justify-center px-4 py-6 card-face">
                <div className="mb-4">{service.icon}</div>
                <h3 className="font-semibold text-lg">{service.name}</h3>
              </div>

              {/* Back Side */}
              <div className="absolute w-full h-full bg-[#f6eabe] text-[#192B3A] rotate-y-180 flex flex-col justify-center text-center px-6 card-face overflow-hidden">
                <p className="text-md font-semibold mb-2">{service.sub_text}</p>
                <p className="text-sm text-[#192B3A] overflow-hidden text-ellipsis">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Headertwo;
