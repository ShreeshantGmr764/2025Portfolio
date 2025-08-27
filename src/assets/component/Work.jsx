import React from "react";
import { motion } from "framer-motion";
import { FaBriefcase, FaCheckCircle } from "react-icons/fa";

const Work = () => (
  <section id="work" className="relative py-20 overflow-hidden">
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
        Work Experience
      </motion.h3>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto p-8 rounded-2xl backdrop-blur-sm border border-white/40 shadow-xl 
          bg-white/30 hover:bg-white/40 transition-all duration-300"
      >
        <div className="flex items-center gap-4 mb-6">
          <FaBriefcase className="text-3xl text-indigo-500" />
          <div>
            <h4 className="text-2xl font-semibold text-indigo-600">
              Raffles Educare Associates
            </h4>
            <p className="text-gray-600">Australia & USA Counsellor</p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <p className="text-gray-700">
            <span className="font-semibold">Location:</span> Kathmandu, Nepal
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Duration:</span> June 5, 2025 – Present
          </p>
        </div>

        <motion.div className="space-y-6">
          <div>
            <h5 className="font-semibold text-indigo-600 mb-3">Key Responsibilities</h5>
            <ul className="space-y-2">
              {[
                "Guided students through the application process for Australian and US universities",
                "Provided personalized counselling and support for course and visa selection",
                "Assisted with document preparation and interview readiness",
                "Communicated with international institutions and maintained up-to-date knowledge"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start gap-2 text-gray-700"
                >
                  <FaCheckCircle className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-indigo-600 mb-3">Key Learnings</h5>
            <ul className="space-y-2">
              {[
                "Enhanced communication and interpersonal skills through daily client interaction",
                "Developed strong organizational and multitasking abilities",
                "Gained in-depth knowledge of international education systems and visa processes",
                "Improved problem-solving skills by addressing unique client needs and challenges"
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (0.1 * index) }}
                  className="flex items-start gap-2 text-gray-700"
                >
                  <FaCheckCircle className="text-indigo-400 mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  </section>
);

export default Work;
