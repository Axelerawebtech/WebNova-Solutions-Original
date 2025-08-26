import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[90%] sm:w-[85%] lg:w-[80%] rounded-xl bg-white/30 backdrop-blur-md shadow-md">
      <div className="relative flex items-center justify-between px-6 py-4">
        {/* Left: Logo */}
        <div className="z-10">
         <Link to='/'><img
            src="/logo.png" // Replace with your actual logo path
            alt="Quantum axis Logo"
            className=" w-24  object-contain"
          /></Link> 
        </div>

        {/* Center: Menu */}
        <nav className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 space-x-6 text-sm font-medium text-[#1462A7] z-0">
        <Link to='/' className="hover:text-[#8BABC3] transition">HOME</Link> 
          <Link to='/about-us' className="hover:text-[#8BABC3] transition"> ABOUT US</Link>
          <Link to='/services' className="hover:text-[#8BABC3] transition">SERVICES</Link>
          <Link to='/blogs' className="hover:text-[#8BABC3] transition"> BLOGS</Link>
          <Link to='/contact-us' className="hover:text-[#8BABC3] transition"> CONTACT US</Link>
        </nav> 

        {/* Right: Hamburger */}
        <div className="md:hidden z-10">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800">
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 pt-2 bg-white/80 backdrop-blur-md rounded-b-xl">
          <nav className="flex flex-col space-y-3 text-[#1926BA] text-sm font-medium">
           <Link to='/' className="hover:text-[#8BABC3] transition" onClick={() => setIsOpen(false)}> Home</Link>
            <Link to='/about-us'  className="hover:text-[#8BABC3] transition" onClick={() => setIsOpen(false)}> About Us</Link>
            <Link to='/services' className="hover:text-[#8BABC3] transition" onClick={() => setIsOpen(false)}>Services</Link>
            <Link to='/blogs' className="hover:text-[#8BABC3] transition" onClick={() => setIsOpen(false)}> Blogs</Link>
            <Link to='/contact-us' className="hover:text-[#8BABC3] transition" onClick={() => setIsOpen(false)}> Contact Us</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
