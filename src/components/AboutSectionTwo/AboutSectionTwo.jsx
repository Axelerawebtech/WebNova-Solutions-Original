import React , { forwardRef } from "react";
 import { Link } from "react-router-dom";

const AboutSectionTwo = forwardRef((props, ref) => {
  return (
    <section className="bg-[#a3d9ff] py-16 px-4 flex justify-center"
    ref={ref}
    id="our-mission">
      <div className="bg-[#f7f5ef] w-full max-w-7xl rounded-2xl p-10 flex flex-col lg:flex-row items-center justify-between">
        
        {/* Text Content */}
        <div className="max-w-2xl text-center lg:text-left mb-10 lg:mb-0">
          <h2 className="text-4xl font-extrabold text-[#267860] mb-4">
            Our Mission
          </h2>
          <p className="text-[#1462A7] text-lg mb-3">
            The goal of <span className="font-bold">Quantum Axis</span> is to provide top-tier marketing services at the most reasonable price on the market. 
            We aim to give our clients access to the benefits of a <span className="font-bold">Platinum Google partnership</span>, 
            an international marketing workforce, and continuous support regardless of size, industry, or marketing footprint.
          </p>
          <p className="text-[#1462A7] text-lg mb-6">
            We are here for you and provide multiple tiers of service to aid you in whichever stage of growth your company is on its path to maturity. 
            <span className="font-semibold"> See what we are capable of when we work together!</span>
          </p>
          <Link to='/services'><button className="bg-white text-[#267860] px-6 py-2 rounded-lg font-semibold hover:bg-[#f7f5ef] transition">
            Explore our services
          </button></Link>
        </div>

        {/* Image Content */}
        <div className="flex-shrink-0">
          <img
            src='./abt-us-misn-img1.png'
            alt="Target illustration"
            className="w-[280px] sm:w-[300px] lg:w-[350px] object-contain"
          />
        </div>
      </div>
    </section>
  );
});

export default AboutSectionTwo;
