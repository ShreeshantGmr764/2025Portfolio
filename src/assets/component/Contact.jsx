import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaPhone } from 'react-icons/fa';

const ContactLink = ({ icon: Icon, href, text, color }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`flex items-center gap-3 p-4 rounded-xl ${color} 
      backdrop-blur-sm border border-white/40 shadow-lg
      transition-all duration-300 hover:scale-105`}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    <Icon className="text-2xl" />
    <span className="font-medium">{text}</span>
  </motion.a>
);

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white/20 to-purple-50/30 backdrop-blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative container mx-auto px-4"
      >
        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-12 text-center"
        >
          Get in Touch
        </motion.h3>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <ContactLink
            icon={FaWhatsapp}
            href="https://wa.me/+9779860871853"
            text="Chat on WhatsApp"
            color="bg-green-500/10 text-green-600 hover:bg-green-500/20"
          />
          
          <ContactLink
            icon={FaEnvelope}
            href="mailto:shreeshantghimire@gmail.com"
            text="Send Email"
            color="bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20"
          />
          
          <ContactLink
            icon={FaPhone}
            href="tel:+9779860871853"
            text="Call Me"
            color="bg-purple-500/10 text-purple-600 hover:bg-purple-500/20"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
