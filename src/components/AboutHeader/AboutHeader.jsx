import React from "react";
import { motion } from "framer-motion";

const AboutHeader = () => {
    return (
        <section className="min-h-screen flex items-center bg-[#fffefc] mt-20">
            <div className="w-full max-w-[1280px] mx-auto px-4 md:px-0 flex flex-col lg:flex-row items-center justify-between">
                
                {/* Text Content */}
                <motion.div
                    initial={{ x: -60, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 max-w-2xl text-center lg:text-left lg:pl-14"
                >
                    <div className="mt-10">
                        <h2 className="text-4xl md:text-5xl font-semibold text-[#267860] mb-3 leading-tight">
                            We Bring Market Insight, Knowledge, and Experience To Your Marketing Blueprint
                        </h2>
                        <p className="text-[#1462A7] mt-4">
                            As highly integrated business professionals, the leadership of QA brings immense knowledge and professionalism to our dealings.
                            Collectively, we can help you tackle all your marketing challenges with ease.
                        </p>
                        <p className="mt-2 text-[#1462A7]">
                            With us, you can expect much more marketing acumen beneath the surface as we help your business grow.
                        </p>
                    </div>
                </motion.div>

                {/* Image Section */}
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 mt-10 lg:mt-0 flex justify-end pr-4"
                >
                    <img
                        src="./header-img-8.jpeg"
                        alt="Hero Illustration"
                        className="w-full max-w-lg h-[450px] rounded-xl object-cover shadow-lg"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default AboutHeader;
