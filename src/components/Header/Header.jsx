import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <section className="bg-white min-h-screen flex items-center mt-24">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-0 flex flex-col md:flex-row items-center justify-start">
        
        {/* Text Group */}
        <motion.div
          className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left md:pl-20"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-[#267860] leading-tight">
            Accelerate Your <br /> Business Growth
          </h1>
          <p className="text-lg mt-4 text-[#1926BA] max-w-lg mx-auto md:mx-0">
            We just don’t sell you our marketing solutions; we help you utilize these solutions to increase your sales beyond what you were doing before joining us.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 bg-[#1462A7] hover:bg-[#E6E0D7] text-white font-semibold px-6 py-3 rounded-full shadow-md transition duration-300 w-fit mx-auto md:mx-0"
          >
            <Link to="/contact-us">Connect With Us</Link>
          </motion.button>
        </motion.div>

        {/* Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
        >
          <img
            src="/about-us-header.jpeg"
            alt="Hero Visual"
            className="w-full h-[500px] max-w-md md:max-w-lg"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
