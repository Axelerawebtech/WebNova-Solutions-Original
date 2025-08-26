import { Link } from 'react-router-dom';
import { Facebook, Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#778899] text-white px-6 py-12">
      {/* Grid layout for 3 columns */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {/* Column 3: Logo + Social (stacked) */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-3 ">
          <img src="/logo.png" alt="Logo" className="w-36 object-cover " />
          <p className="font-medium">Connect with us:</p>
          <div className="flex gap-4">
            <Facebook
              className="w-6 h-6 cursor-pointer hover:text-[#267860] transition-transform hover:scale-125"
              onClick={() => window.open('https://facebook.com', '_blank')}
            />
            <Instagram
              className="w-6 h-6 cursor-pointer hover:text-[#267860] transition-transform hover:scale-125"
              onClick={() => window.open('https://instagram.com', '_blank')}
            />
           
          </div>
        </div>

        {/* Column 1: Navigation */}
        <div className="flex flex-col gap-3 text-center sm:text-left items-center sm:items-start">
          <Link to="/about-us" className="hover:text-[#267860] mb-5 mt-4">About Us</Link>
          <Link to="/about-us#our-mission" className="hover:text-[#267860] mb-5">
            Our Values
          </Link>
          <Link to="/contact-us" className="hover:text-[#267860] mb-5">Contact Us</Link>
        </div>

        {/* Column 2: Policies */}
        <div className="flex flex-col gap-3 text-center sm:text-left items-center sm:items-start">
          <Link to="/general-terms" className="hover:text-[#267860] mb-5 mt-4">General Terms</Link>
          <Link to="/data-security" className="hover:text-[#267860] mb-5">Data Security</Link>
          <Link to="/cookie-policy" className="hover:text-[#267860] mb-5">Cookie Policy</Link>
        </div>



      </div>

      <div className="mt-10 border-t border-white/20 pt-4 grid grid-cols-1 md:grid-cols-3 text-sm">
        {/* Left: Terms & Privacy (aligns with Column 1) */}
        <div className="flex justify-center md:justify-start gap-6 text-center md:text-left mb-2 md:mb-0">
          <Link to="/terms-of-service" className="hover:text-[#267860]">Terms of Service</Link>
          <Link to="/privacy-policy" className="hover:text-[#267860]">Privacy Policy</Link>
        </div>

        {/* Spacer for center column (can be empty) */}
        <div className="hidden md:block" />

        {/* Right: Copyright (aligns with Column 3) */}
        <p className="text-center md:text-right">© {year} Quantum-Axis All Rights Reserved</p>
      </div>



    </footer>
  );
};

export default Footer;
