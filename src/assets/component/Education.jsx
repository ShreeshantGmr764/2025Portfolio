import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaLaptopCode, FaSchool } from 'react-icons/fa'

const EducationCard = ({ icon: Icon, title, subtitle, date, details, isActive }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`p-6 rounded-2xl backdrop-blur-sm border border-white/40 shadow-xl 
      ${isActive ? 'bg-white/40' : 'bg-white/30'} 
      hover:bg-white/50 transition-all duration-300 w-full`}
  >
    <div className="flex items-center justify-center mb-4">
      <Icon className={`text-4xl ${isActive ? 'text-indigo-600' : 'text-indigo-400'}`} />
    </div>
    <h4 className="text-2xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
      {title}
    </h4>
    <p className="text-gray-700 mb-2">{subtitle}</p>
    <p className="text-gray-600">{date}</p>
    {details && (
      <ul className="mt-4 space-y-2 text-gray-700">
        {details.map((detail, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * index }}
            className="flex items-start"
          >
            <span className="text-indigo-400 mr-2">•</span>
            {detail}
          </motion.li>
        ))}
      </ul>
    )}
  </motion.div>
);

const Education = () => {
  return (
    <section id="education" className="relative py-20 overflow-hidden">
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
          Education & Training
        </motion.h3>

        <div className="max-w-3xl mx-auto space-y-8">
          <EducationCard
            icon={FaGraduationCap}
            title="Bachelor of Computer Applications (BCA)"
            subtitle="Prime College, Nayabazar, Kathmandu"
            date=" Present"
            isActive={true}
          />

          <EducationCard
            icon={FaSchool}
            title="High School"
            subtitle="National School of Sciences, Lainchaur, Kathmandu"
            date="August 2024"
            details={["GPA: 3.34"]}
          />

          <EducationCard
            icon={FaLaptopCode}
            title="MERN Stack Development Training"
            subtitle="Mindrisers Institute of Technology"
            date="2024"
            details={[
              "Developed dynamic web projects using React.js and Tailwind CSS",
              "Focused on responsive design and user interaction optimization"
            ]}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Education
