import React from "react";
import { motion } from "framer-motion";
import { FaCode, FaGraduationCap, FaQuoteLeft } from "react-icons/fa";

const About = () => (
  <section id="about" className="relative py-20 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/30 via-white/20 to-purple-50/30 backdrop-blur-3xl" />
    
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative max-w-4xl mx-auto px-6"
    >
      <motion.div 
        className="text-center mb-12 p-8 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/40 shadow-xl"
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-8">
          About Me
        </h3>
        <div className="space-y-6 text-lg text-gray-700/90 backdrop-blur-sm">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            Hi, I'm <span className="font-semibold text-indigo-600">Shreeshant Ghimire</span>, a tech enthusiast and aspiring developer from Nepal.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Currently pursuing my <span className="font-semibold">Bachelor of Computer Applications (BCA)</span> at Prime College, Nayabazar, while working as an <span className="font-semibold">Australia & USA Education Counsellor</span>.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            My technical journey includes working with <span className="text-indigo-600">C, C++, and JavaScript</span>, with a focus on web development using <span className="text-indigo-600">React and Tailwind CSS</span>. I'm particularly interested in Data Structures, Algorithms, and Machine Learning.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            Beyond coding, I'm an avid sports enthusiast who enjoys football, cricket, chess, and volleyball. Music is another passion that helps me find rhythm and balance in life.
          </motion.p>

          <motion.p 
            className="italic text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            I believe in continuous learning and am always excited to take on new challenges in the tech world.
          </motion.p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 text-center p-8 bg-white/20 backdrop-blur-md rounded-2xl border border-white/40 shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <FaQuoteLeft className="mx-auto text-3xl text-indigo-400/80 mb-4" />
        <p className="text-xl font-medium text-indigo-900/90">"Stay hungry. Stay foolish."</p>
        <p className="text-indigo-600/90 mt-2">– Steve Jobs</p>
      </motion.div>
    </motion.div>
  </section>
);

export default About;

