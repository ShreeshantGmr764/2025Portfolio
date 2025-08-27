import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaDatabase, FaPython, FaPhp, FaCuttlefish, FaTerminal, FaLaptopCode, FaVial, FaProjectDiagram, FaUniversity, FaComments, FaUserGraduate, FaSearch, FaUserTie, FaRegLightbulb, FaCogs, FaLayerGroup, FaCube } from "react-icons/fa";
import { SiTailwindcss, SiVite, SiMongodb, SiNpm, SiYarn, SiExpress } from "react-icons/si";

const SkillCard = ({ title, icon: Icon, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="p-6 rounded-2xl backdrop-blur-sm border border-white/40 shadow-xl 
      bg-white/30 hover:bg-white/40 transition-all duration-300"
  >
    <h4 className="text-xl font-semibold text-indigo-600 mb-4 flex items-center gap-2">
      <Icon className="text-indigo-500" /> {title}
    </h4>
    {children}
  </motion.div>
);

const Skill = () => (
  <section id="skills" className="relative py-20 overflow-hidden">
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
        My Skills & Tech Stack
      </motion.h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Web Development */}
        <SkillCard title="Web Development" icon={FaLaptopCode}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaHtml5, text: "HTML", color: "text-orange-500" },
              { icon: FaCss3Alt, text: "CSS", color: "text-blue-500" },
              { icon: FaJs, text: "JavaScript", color: "text-yellow-400" },
              { icon: FaReact, text: "React.js", color: "text-cyan-500", note: "(Hooks, Components)" },
              { icon: SiTailwindcss, text: "Tailwind CSS", color: "text-sky-400", note: "(Preferred)" },
              { icon: SiVite, text: "Vite", color: "text-purple-500" },
              { icon: FaGitAlt, text: "Git", color: "text-orange-600" },
              { icon: FaGithub, text: "GitHub", color: "text-gray-800" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Backend Development */}
        <SkillCard title="Backend Development" icon={FaDatabase}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaNodeJs, text: "Node.js", color: "text-green-600" },
              { icon: SiExpress, text: "Express.js", color: "text-gray-700" },
              { icon: SiMongodb, text: "MongoDB", color: "text-green-700", note: "(Connection strings)" },
              { icon: FaVial, text: "Form validation & authentication", color: "text-indigo-400" },
              { icon: FaProjectDiagram, text: "Backend logic for projects (Coffo, gaming-hub, etc.)", color: "text-indigo-400" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Programming Languages */}
        <SkillCard title="Programming Languages" icon={FaCogs}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaCuttlefish, text: "C", color: "text-blue-700" },
              { icon: FaPython, text: "Python", color: "text-yellow-600", note: "(Basic)" },
              { icon: FaJs, text: "JavaScript", color: "text-yellow-400", note: "(Intermediate, full stack)" },
              { icon: FaPhp, text: "PHP", color: "text-indigo-700", note: "(Basic)" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Computer Science Concepts */}
        <SkillCard title="Computer Science Concepts" icon={FaLayerGroup}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaCube, text: "Data Structures & Algorithms", color: "text-indigo-400", note: "(Learning focus)" },
              { icon: FaProjectDiagram, text: "Basic APIs", color: "text-indigo-400" },
              { icon: FaRegLightbulb, text: "Basic Machine Learning", color: "text-yellow-400", note: "(aspiration)" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Tech Stack Experience */}
        <SkillCard title="Tech Stack Experience" icon={FaLaptopCode}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaDatabase, text: "MERN Stack (MongoDB, Express.js, React.js, Node.js)", color: "text-green-700" },
              { icon: FaProjectDiagram, text: "Full-stack development (Front + Backend integration)", color: "text-indigo-400" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Other Technical Tools */}
        <SkillCard title="Other Technical Tools" icon={FaTerminal}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaLaptopCode, text: "VS Code", color: "text-indigo-400" },
              { icon: FaTerminal, text: "Terminal / Command Line", color: "text-gray-700" },
              { icon: SiNpm, text: "npm", color: "text-red-600" },
              { icon: SiYarn, text: "yarn", color: "text-blue-400" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>

        {/* Soft Skills & Work Ethic */}
        <SkillCard title="Soft Skills & Work Ethic" icon={FaUserTie}>
          <ul className="space-y-2 text-gray-700">
            {[
              { icon: FaUserGraduate, text: "Counseling (Australia & USA education)", color: "text-indigo-400" },
              { icon: FaSearch, text: "Research (universities, courses, scholarships)", color: "text-indigo-400" },
              { icon: FaComments, text: "Communication (formal and respectful)", color: "text-indigo-400" },
              { icon: FaRegLightbulb, text: "Independent learner (project-driven)", color: "text-yellow-400" }
            ].map((skill, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-2"
              >
                <skill.icon className={skill.color} />
                {skill.text}
                {skill.note && <span className="text-xs text-gray-500">({skill.note})</span>}
              </motion.li>
            ))}
          </ul>
        </SkillCard>
      </div>
    </motion.div>
  </section>
);

export default Skill;

