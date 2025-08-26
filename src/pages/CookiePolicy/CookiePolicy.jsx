import { Link } from 'react-router-dom';

const CookiePolicy = () => {
  return (
    <div className="px-4 md:px-20 lg:px-48 py-20 w-full text-gray-800 mt-20">
      <h2 className="text-3xl font-semibold text-[#1926BA] pb-2">Cookie Policy</h2>
      <h4 className="text-md text-gray-500 mb-6">Last updated: 20th February, 2025</h4>

      <p className="mb-6">
        Quantum Axis (“we,” “us,” or “our”) uses cookies and similar tracking technologies on the [website name] website
        (the “Service”). This Cookie Policy explains what cookies are, how we use them, and your choices regarding cookies.
      </p>

      <ol className="space-y-6">
        <li>
          <span className="text-[#1926BA] font-bold">What Are Cookies?</span>
          <p className="pt-2">
            Cookies are small pieces of data sent from a website and stored on a user's device by the web browser while the
            user is browsing. They are widely used to make websites work more efficiently and to provide information to the
            owners of the site.
          </p>
        </li>

        <li>
          <span className="text-[#1926BA] font-bold">Types of Cookies We Use</span>
          <p className="pt-2">We use the following types of cookies on our Service:</p>
          <p className="pt-2">
            - <b>Essential Cookies:</b> Necessary for the website to function properly.<br />
            - <b>Performance Cookies:</b> Collect info about usage patterns to improve experience.<br />
            - <b>Functionality Cookies:</b> Remember user preferences (language, region, etc.).<br />
            - <b>Targeting Cookies:</b> Track browsing to deliver personalized ads and limit ad frequency.
          </p>
        </li>

        <li>
          <span className="text-[#1926BA] font-bold">How We Use Cookies</span>
          <p className="pt-2">We use cookies for various purposes:</p>
          <p className="pt-2">
            - To operate and maintain our Service.<br />
            - To improve your browsing experience by remembering your preferences.<br />
            - To analyze how our Service is used and to measure the effectiveness of our marketing campaigns.<br />
            - To deliver personalized advertising based on your browsing behavior.
          </p>
        </li>

        <li>
          <span className="text-[#1926BA] font-bold">Third-Party Cookies</span>
          <p className="pt-2">
            In addition to our own cookies, we may also use third-party cookies to report usage statistics of the Service,
            deliver advertisements on and through the Service, and so on. These third-party cookies are placed by websites
            other than our own and are subject to the respective privacy policies of these third parties.
          </p>
        </li>

        <li>
          <span className="text-[#1926BA] font-bold">Your Choices Regarding Cookies</span>
          <p className="pt-2">You have several options to control or limit how cookies are used on our website:</p>
          <p className="pt-2">
            - <b>Browser Settings:</b> Configure your browser to refuse or delete cookies, or alert you when one is set.<br />
            - <b>Opt-Out Tools:</b> Some third-party services offer opt-outs on their websites.
          </p>
          <p className="pt-2">
            Please note that if you disable or refuse cookies, some parts of our Service may become inaccessible or may not function properly.
          </p>
        </li>

        <li>
          <span className="text-[#1926BA] font-bold">Changes to This Cookie Policy</span>
          <p className="pt-2">
            We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new policy
            on this page. Please review it periodically. Changes are effective when posted.
          </p>
        </li>
      </ol>

      <h3 className="text-xl font-semibold text-[#1926BA] mt-10">Contact Us</h3>
      <p className="py-4">
        If you have any questions or concerns about our information security practices, please don't hesitate to reach out:
      </p>
      <p className="pb-6">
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

export default CookiePolicy;
