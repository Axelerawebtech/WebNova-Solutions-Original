import { Link } from "react-router-dom";

const TermsOfService = () => {
  return (
    <div className="px-6 md:px-20 lg:px-32 xl:px-48 py-20 w-full max-w-7xl mx-auto text-[#333] mt-32">
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1926BA] mb-2">
        Terms of Service
      </h2>
      <h4 className="text-sm text-gray-500 mb-6">
        Last Updated: 4th March, 2025
      </h4>

      <p className="text-lg mb-10">
        Welcome to Quantum-Axis. These terms and conditions outline the rules
        and regulations for the use of Quantum-Axis's Website, located at
        quantum-axis.com/terms-of-service
      </p>

      <ol className="list-decimal pl-6 space-y-6 text-base">
        <li>
          <span className="font-bold text-[#1462A7]">Acceptance of Terms: </span>
          By accessing or using this website, you agree to comply with and be
          bound by these terms and conditions. If you do not agree to these
          terms, please do not use this website.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Intellectual Property Rights: </span>
          Unless otherwise stated, Quantum-Axis and/or its licensors own the
          intellectual property rights for all material on quantum-axis.com.
          All intellectual property rights are reserved. You may access this
          material for your own personal use subject to restrictions set in
          these terms.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">User Content: </span>
          “User content” refers to material (text, images, audio, video, etc.)
          submitted to the site. By submitting user content, you grant
          Quantum-Axis a worldwide, royalty-free license to use, reproduce,
          publish, and distribute it. You also allow sublicensing and legal
          action for violations.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Restrictions:</span>
          <ul className="list-disc pl-6 mt-2 space-y-2 text-sm md:text-base">
            <li>Republishing site content without permission</li>
            <li>Selling or sublicensing site material</li>
            <li>Using the website in a damaging or unlawful manner</li>
            <li>Using the site in violation of laws or regulations</li>
            <li>Data mining, harvesting, or similar activities</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Limitation of Liability: </span>
          Quantum-Axis and its affiliates shall not be held liable for any
          damages arising out of your use of this website.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Indemnification: </span>
          You agree to indemnify and hold Quantum-Axis harmless from any
          liability, loss, or expense arising from your website use or violation
          of these terms.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Severability: </span>
          If any provision is found to be invalid, the remaining provisions will
          remain in full effect.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Variation of Terms: </span>
          Quantum-Axis may revise these terms at any time. Continued use of the
          site implies agreement to the updated terms.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Assignment: </span>
          Quantum-Axis may assign its rights and obligations under these terms
          without notice. You may not assign your rights.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Entire Agreement: </span>
          These terms constitute the entire agreement between you and
          Quantum-Axis concerning your use of the site.
        </li>

        <li>
          <span className="font-bold text-[#1462A7]">Governing Law & Jurisdiction: </span>
          These terms are governed by the laws of the State of Missouri and the
          United States. You agree to the jurisdiction of Missouri courts.
        </li>
      </ol>

      <div className="mt-12">
        <h3 className="text-xl font-semibold text-[#1926BA] mb-2">Contact Us</h3>
        <p className="mb-2">
          If you have any questions or concerns about our information security
          practices, please don&apos;t hesitate to reach out:
        </p>
        <p className="mb-6">
          Email:{" "}
          <span className="text-[#1462A7] font-semibold">
           services@quantum-axis.com
          </span>
        </p>

        <Link to="/">
          <button className="bg-[#1462A7] hover:bg-[#E6E0D7] text-white px-6 py-3 rounded-full  transition">
            Back To Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default TermsOfService;
