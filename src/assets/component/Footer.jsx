import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaInstagram, FaGithub, FaHeart } from "react-icons/fa"
import { CiFacebook, CiLinkedin } from "react-icons/ci"

const SocialLink = ({ to, icon: Icon }) => (
  <motion.div
    whileHover={{ scale: 1.2, y: -2 }}
    whileTap={{ scale: 0.9 }}
  >
    <Link 
      to={to}
      className="w-10 h-10 flex items-center justify-center rounded-full 
        bg-white/30 backdrop-blur-sm border border-white/40 shadow-lg
        text-indigo-600 hover:text-indigo-500 hover:border-indigo-400 
        transition-all duration-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="text-xl" />
    </Link>
  </motion.div>
)

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-50/30 via-white/20 to-transparent backdrop-blur-sm" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative container mx-auto px-4 text-center"
      >
        <motion.p 
          className="flex items-center justify-center text-gray-600 mb-6 text-sm md:text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Made with <FaHeart className="mx-2 text-red-500 animate-pulse" /> by Shreeshant Ghimire
        </motion.p>

        <motion.div 
          className="flex justify-center items-center gap-4 mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <SocialLink to="https://www.linkedin.com/in/shreeshant-gmr-501468288/" icon={CiLinkedin} />
          <SocialLink to="https://github.com/ShreeshantGmr764" icon={FaGithub} />
          <SocialLink to="https://www.instagram.com/g_srishant764/" icon={FaInstagram} />
          <SocialLink to="https://www.facebook.com/shreeshant.ghimire" icon={CiFacebook} />
        </motion.div>

        <motion.p 
          className="text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          &copy; {currentYear} All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  )
}

export default Footer
