import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="px-6 md:px-20 lg:px-32 xl:px-48 py-20 w-full max-w-7xl mx-auto text-[#333] mt-32">
      <h2 className="text-3xl md:text-4xl font-semibold text-[#1926BA] mb-2">
        Privacy Policy - Quantum Axis
      </h2>
      <h4 className="text-sm text-gray-500 mb-6">Last updated: 21st February, 2025</h4>

      <p className="text-lg mb-10">
        Quantum Axis (“we,” “us,” or “our”) operates the Quantum Axis website (the “Service”). 
        This Privacy Policy explains how we collect, use, and share your personal information when 
        you visit or interact with our website. By using our Service, you agree to the collection and 
        use of information in accordance with this policy.
      </p>

      <ol className="space-y-10">
        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Information We Collect</h3>
          <p className="mb-2">
            We collect various types of information to provide and improve our Service for you, including:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Personal Information:</strong> When you create an account, sign up for our newsletter, 
              or contact us, we may collect details like your name, email address, phone number, and postal address.
            </li>
            <li>
              <strong>Usage Data:</strong> Includes IP address, browser type, operating system, and pages visited.
            </li>
            <li>
              <strong>Cookies & Tracking:</strong> Used for analytics and functionality. You can disable them in browser settings.
            </li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">How We Use Your Information</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>To provide, maintain, and improve our Service</li>
            <li>To notify you about changes</li>
            <li>To allow interactive features</li>
            <li>To provide customer support</li>
            <li>To gather analytics and improve experience</li>
            <li>To detect and address issues</li>
            <li>To send marketing or promotional content (if opted in)</li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Sharing Your Information</h3>
          <p className="mb-2">
            We don’t sell or rent your data. We may share it with:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Service Providers:</strong> For analytics or support, bound by confidentiality agreements.
            </li>
            <li>
              <strong>Legal Requirements:</strong> If required by law or government requests.
            </li>
          </ul>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Security of Your Information</h3>
          <p>
            We use reasonable measures to protect your data, but no method is 100% secure.
          </p>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Your Data Protection Rights</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>Access, update, or delete your data</li>
            <li>Object or restrict processing</li>
            <li>Withdraw consent at any time</li>
          </ul>
          <p className="mt-2">Contact: <span className="font-semibold text-[#1462A7]">services@quantum-axis.com</span></p>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Links to Other Sites</h3>
          <p>
            We are not responsible for the privacy practices of external websites linked from our Service.
          </p>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Children’s Privacy</h3>
          <p>
            Our Service is not intended for users under 13. If you suspect a child has shared data with us, contact us immediately.
          </p>
        </li>

        <li>
          <h3 className="text-xl font-semibold text-[#1462A7] mb-2">Changes to This Privacy Policy</h3>
          <p>
            We may update this Privacy Policy periodically. Changes are effective once posted on this page.
          </p>
        </li>
      </ol>

      <div className="mt-12">
        <h3 className="text-xl font-semibold text-[#1926BA] mb-2">Contact Us</h3>
        <p className="mb-2">
          If you have any questions or concerns, please reach out:
        </p>
        <p className="mb-6">
          Email: <span className="text-[#1462A7] font-semibold">services@quantum-axis.com</span>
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

export default PrivacyPolicy;
