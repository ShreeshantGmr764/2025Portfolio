import React from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaFacebook, FaDownload } from "react-icons/fa";
import ProfileImg from "../images/Shreeshant_CV_Profile.png";

const SocialLink = ({ href, icon: Icon, color }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center 
      backdrop-blur-sm border border-white/40 shadow-lg hover:shadow-xl
      transition-all duration-300 text-2xl`}
    whileHover={{ y: -4, scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    <Icon />
  </motion.a>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
    {/* Background Effects */}
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white/20 to-purple-50/30 backdrop-blur-3xl" />
    <div className="absolute inset-0 bg-grid-pattern opacity-[0.015]" />
    
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative container mx-auto px-4 text-center z-10"
    >
      {/* Profile Image */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 1 }}
        className="relative mx-auto mb-8 w-40 h-40"
      >
        <div className="absolute inset-0 bg-indigo-600/20 rounded-full blur-2xl" />
        <img
          src={ProfileImg}
          alt="Shreeshant Ghimire"
          className="relative w-40 h-40 rounded-full border-4 border-white/80 shadow-xl object-cover"
        />
      </motion.div>

      {/* Text Content */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-4 mb-8"
      >
        <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Shreeshant Ghimire
        </h1>
        <h2 className="text-2xl font-semibold text-gray-700">Web Developer</h2>
        <motion.p 
          className="text-xl text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          MERN Stack Developer
        </motion.p>
      </motion.div>

      {/* Social Links */}
      <motion.div 
        className="flex gap-4 justify-center mb-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <SocialLink 
          href="https://www.linkedin.com/in/shreeshant-gmr-501468288/"
          icon={FaLinkedin}
          color="bg-white/30 text-indigo-600 hover:bg-indigo-600/10"
        />
        <SocialLink 
          href="https://github.com/ShreeshantGmr764"
          icon={FaGithub}
          color="bg-white/30 text-gray-800 hover:bg-gray-600/10"
        />
        <SocialLink 
          href="https://www.facebook.com/shreeshant.ghimire"
          icon={FaFacebook}
          color="bg-white/30 text-blue-600 hover:bg-blue-600/10"
        />
      </motion.div>

      {/* CV Download Button */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.a
          href="https://docs.google.com/document/d/1iNietHwvitHWaf4UbqVkCJzxYqNej1rai84zSQt0GFY/edit?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600
            text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl
            backdrop-blur-sm transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaDownload className="mr-2" /> Download CV
        </motion.a>
      </motion.div>
    </motion.div>
  </section>
);

export default Hero;
