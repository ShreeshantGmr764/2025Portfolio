import React, { useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope } from 'react-icons/fa';

const NavLink = ({ to, children, isSpecial }) => (
  <motion.li
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.95 }}
  >
    <ScrollLink
      to={to}
      spy={true}
      smooth={true}
      duration={800}
      offset={-70} // Adjusted offset for better positioning
      className={`cursor-pointer transition-all duration-300 ${
        isSpecial 
          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-xl hover:shadow-lg flex items-center gap-2' 
          : 'hover:text-indigo-600'
      }`}
      activeClass="text-indigo-600"
    >
      {isSpecial && <FaEnvelope className="text-white/90" />}
      {children}
    </ScrollLink>
  </motion.li>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-white/20">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <motion.h1 
          className="text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
        >
          <ScrollLink
            to="home"
            smooth={true}
            duration={800}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent cursor-pointer"
          >
            Shreeshant Ghimire
          </ScrollLink>
        </motion.h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center space-x-8 text-lg">
            <NavLink to="home">Home</NavLink>
            <NavLink to="about">About</NavLink>
            <NavLink to="skills">Skills</NavLink>
            <NavLink to="education">Education</NavLink>
            <NavLink to="card" isSpecial={true}>Contact Me</NavLink>
          </ul>
        </nav>

        {/* Hamburger Menu Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-indigo-600 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
            />
          </svg>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/90 backdrop-blur-md shadow-lg overflow-hidden border-t border-white/20"
          >
            <ul className="flex flex-col space-y-4 p-4">
              <NavLink to="home" onClick={toggleMenu}>Home</NavLink>
              <NavLink to="about" onClick={toggleMenu}>About</NavLink>
              <NavLink to="skills" onClick={toggleMenu}>Skills</NavLink>
              <NavLink to="education" onClick={toggleMenu}>Education</NavLink>
              <NavLink 
                to="card" 
                onClick={() => {
                  toggleMenu();
                  // Add small delay to ensure smooth scroll after menu closes
                  setTimeout(() => {
                    document.getElementById('card').scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }, 300);
                }} 
                isSpecial={true}
              >
                Contact Me
              </NavLink>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
