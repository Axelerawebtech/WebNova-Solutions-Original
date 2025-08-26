import { Link } from 'react-router-dom';

const GeneralTerms = () => {
  return (
    <div className="px-4 md:px-12 lg:px-40 py-20 w-full text-gray-800 mt-20">
      <h2 className="text-3xl font-semibold text-[#1926BA] pb-2">General Terms</h2>
      <h4 className="text-md text-gray-500 mb-6">Last updated: 4th March, 2025</h4>

      <p className="text-lg mb-6">
        Welcome to Quantum-Axis! These general terms and conditions govern your use of Quantum-Axis's website, located at
        quantum-axis.com
      </p>

      <ol className="space-y-5 text-base list-decimal pl-6">
        <li>
          <span className="text-[#1926BA] font-bold">Acceptance of Terms</span> – By accessing or using this website, you agree to comply with and be bound by these terms and conditions. If you do not agree to these terms, please do not use this website.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Intellectual Property Rights</span> – Unless otherwise stated, Quantum-Axis and/or its licensors own the intellectual property rights for all material on quantum-axis.com. All intellectual property rights are reserved. You may access this material for your own personal use subject to the restrictions set in these terms and conditions.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">User Content</span> – “User content” refers to material (including without limitation text, images, audio material, video material, and audio-visual material) that you submit to this website. By submitting user content, you grant Quantum-Axis a worldwide, irrevocable, non-exclusive, royalty-free license to use, reproduce, adapt, publish, translate, and distribute your user content in any media. You also grant Quantum-Axis the right to sub-license these rights and bring an action for infringement.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Restrictions</span> – You are prohibited from the following:
          <ul className="list-disc pl-10 mt-2 space-y-1">
            <li>Republishing website material in other media without prior permission</li>
            <li>Selling, sublicensing, or commercializing any website material</li>
            <li>Using this website in any manner that could damage the website</li>
            <li>Using this website contrary to applicable laws and regulations</li>
            <li>Engaging in data mining, harvesting, or similar activity</li>
          </ul>
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Limitation of Liability</span> – In no event shall Quantum-Axis, nor its officers, directors, or employees, be held liable for anything arising out of or in any way connected with your use of this website. This includes indirect, consequential, or special liability.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Indemnification</span> – You agree to indemnify and hold Quantum-Axis harmless from any claims, liabilities, damages, costs, and expenses (including attorneys' fees) arising from your use of this website or your violation of these terms.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Severability</span> – If any provision of these terms is found to be invalid under applicable law, the invalid provision will be removed without affecting the rest of the terms.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Variation of Terms</span> – Quantum-Axis reserves the right to revise these terms at any time. By using this website, you are expected to review them regularly.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Assignment</span> – Quantum-Axis may assign, transfer, or subcontract its rights/obligations. You may not assign or transfer your rights under these terms.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Entire Agreement</span> – These terms constitute the entire agreement between you and Quantum-Axis and supersede all prior agreements.
        </li>
        <li>
          <span className="text-[#1926BA] font-bold">Governing Law & Jurisdiction</span> – These terms are governed by the laws of Missouri and the United States. Disputes will be resolved in Missouri courts.
        </li>
      </ol>

      <h3 className="text-2xl font-semibold text-[#1926BA] mt-10">Contact Us</h3>
      <p className="py-4 text-base">
        If you have any questions or concerns about our information security practices, please don&apos;t hesitate to reach out:
      </p>
      <p className="pb-6 text-base">
        Email: <span className="text-[#1926BA] font-semibold">services@quantum-axis.com</span>
      </p>

      <Link to="/">
        <button className="px-6 py-3 bg-[#1926BA] text-white rounded-md hover:bg-blue-800 transition-all">
          Back To Home
        </button>
      </Link>
    </div>
  );
};

export default GeneralTerms;
