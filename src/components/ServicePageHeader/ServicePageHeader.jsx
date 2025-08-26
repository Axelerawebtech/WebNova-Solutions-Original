import React, {useState} from 'react';

const ServicePageHeader = () => {
 

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat text-center w-full h-screen px-4 py-20 mt-32"
      style={{ backgroundImage: "url('/abt-us-header-img.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
        <p className="uppercase text-xs sm:text-sm text-gray-300 tracking-wider mb-4">
          Strategic Marketing Services
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-snug sm:leading-tight">
          We Strategize Your Marketing Blueprint<br />
          For Accelerated Growth and Impact
        </h1>
        <p className="text-sm sm:text-base lg:text-lg text-gray-200 max-w-3xl">
          Don’t settle for marketing solutions that do not satisfy your expectations.
          Discover your brand growth blueprint with{' '}
          <span className="font-semibold text-white">The Quantum Axis</span> and drive sustainable growth from your marketing efforts.
        </p>
      </div>
    </section>
  );
};

export default ServicePageHeader;
