import { Link } from 'react-router-dom';

const DataSecurity = () => {
  return (
    <div className="px-4 md:px-20 lg:px-48 py-20 w-full text-gray-800 mt-22">
      <h2 className="text-4xl font-semibold text-[#1926BA] pb-2">Data Security</h2>
      <h4 className="text-md text-gray-500 mb-6">Last Updated: March 12th 2025</h4>

      <p className="mb-6">
        Quantum-Axis is committed to safeguarding the privacy and security of our clients' and users' personal information.
        This Data Security Policy outlines the measures we take to protect the data collected through our website, quantum-axis.com.
      </p>

      <ol className="list-decimal pl-6 space-y-6">
        <li>
          <span className="font-bold text-[#1926BA]">Data Collection and Usage</span><br />
          We collect personal information such as names, email addresses, phone numbers, and other relevant details to provide our services. This data is used for purposes including, but not limited to:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Communicating with clients and users</li>
            <li>Providing and improving our services</li>
            <li>Complying with legal obligations</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Data Storage and Protection</span>
          <ul className="list-disc pl-6 mt-2 space-y-2">
            <li><b>Encryption:</b> All personal information collected is stored in encrypted formats both in transit and at rest</li>
            <li><b>Access Control:</b> Access to personal data is restricted to authorized personnel only. We use role-based access control and regularly review permissions</li>
            <li><b>Secure Infrastructure:</b> Our data storage infrastructure is secured using industry-standard security practices, including firewalls, intrusion detection systems, and regular security audits</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Third-Party Service Providers</span><br />
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>We may share personal information with third-party service providers to help us operate our business and website or to administer activities on our behalf. These service providers are contractually obligated to use the information only for the purposes for which it was shared and to adhere to strict data security standards</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Data Breach Response</span><br />
          In the event of a data breach, Quantum-Axis will promptly notify affected individuals and relevant authorities as required by U.S. and Missouri laws. Our data breach response plan includes:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Identifying and containing the breach</li>
            <li>Assessing the impact</li>
            <li>Notifying affected parties</li>
            <li>Implementing measures to prevent future breaches</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">User Rights</span><br />
          Users have the right to:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Access their personal information held by us</li>
            <li>Request corrections to their personal information</li>
            <li>Request the deletion of their personal information</li>
            <li>Opt out of data collection or processing</li>
            <li>To exercise these rights, users can contact us at <span className="text-[#1926BA]">services@quantum-axis.com</span></li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Compliance with Laws</span><br />
          This Data Security Policy is designed to comply with applicable U.S. federal laws and the state laws of Missouri, including but not limited to:
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>The California Consumer Privacy Act (CCPA)</li>
            <li>The General Data Protection Regulation (GDPR)</li>
            <li>The Missouri Personal Information Protection Act (MPIPA)</li>
          </ul>
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Changes to This Policy</span><br />
          Quantum-Axis reserves the right to update this Data Security Policy at any time. We will notify users of any significant changes by posting a notice on our website or by contacting users directly.
        </li>

        <li>
          <span className="font-bold text-[#1926BA]">Contact Information</span><br />
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Quantum Axis</li>
            <li>Saint Louis</li>
            <li className="text-[#1926BA]">services@quantum-axis.com</li>
          </ul>
        </li>
      </ol>

      <Link to="/">
        <button className="mt-10 px-6 py-3 bg-[#1926BA] text-white rounded-md hover:bg-blue-800 transition-all">
          Back To Home
        </button>
      </Link>
    </div>
  );
};

export default DataSecurity;
