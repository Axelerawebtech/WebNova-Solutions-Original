import React from 'react';

const coreValues = [
  {
    icon: 'fa-award',
    title: 'Transparency',
    description:
      'It is important to us to be upfront about the services we provide and their realistic outcomes for your business. It is not in any stakeholder’s best interest to be sold on a product or service that is not right for their business at that time.',
  },
  {
    icon: 'fa-seedling',
    title: 'Frugality',
    description:
      'Marketing costs are inevitable, but every dollar should be spent efficiently to minimize waste. Regardless of revenue, reducing costs while maintaining quality is always a priority.',
  },
  {
    icon: 'fa-recycle',
    title: 'Longevity',
    description:
      'We believe that the mission of QA revolves around helping small businesses grow, which is why we progressively introduce certain tools and services as our relationship begins to develop and trust is established.',
  },
 
  {
    icon: 'fa-hand-holding-hand',
    title: 'Inclusion',
    description:
      'In a modern, technologically connected world, there is no room for exclusion based on race, class, education level, etc. We stand by these beliefs and hire accordingly.',
  },
];

const AboutCoreSection = () => {
  return (
    <div className="bg-white flex flex-col items-center text-center py-10 px-4">
      <div className="mb-8">
        <h3 className="text-[4vw] font-semibold text-[#267860]">Core Values</h3>
        <p className="text-[#1462A7] text-[2.5vw] sm:text-xl pt-3">
          Our core values at QA consist of the following:
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 px-4 py-10 z-[1] relative">
        {coreValues.map((value, index) => (
          <div
            key={index}
            className="w-[280px] h-[250px] p-6 border border-white rounded-lg bg-transparent shadow-[0_0_10px_5px_rgba(0,0,0,0.5)] hover:bg-[#1462A7] hover:-translate-y-5 transition-all duration-500 cursor-pointer text-black flex flex-col items-center"
          >
            <i className={`fa-solid ${value.icon} text-[32px] text-[#1462A7] mb-2`}></i>
            <h5 className="text-lg font-semibold">{value.title}</h5>
            <p className="text-xs pt-2 text-black">{value.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutCoreSection;
