import React from "react";
import { motion } from "framer-motion";
import { FaGamepad, FaCode, FaFolder, FaCoffee } from "react-icons/fa";

const ProjectCard = ({ icon: Icon, title, description, link }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="p-6 rounded-2xl backdrop-blur-sm border border-white/40 shadow-xl 
      bg-white/30 hover:bg-white/40 transition-all duration-300"
  >
    <div className="flex items-center justify-center mb-4">
      <Icon className="text-4xl text-indigo-500" />
    </div>
    <h4 className="text-2xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
      {title}
    </h4>
    <p className="text-gray-700 mb-6">{description}</p>
    <a
      href={link}
      className="inline-flex items-center px-4 py-2 bg-indigo-600/90 text-white rounded-lg
        hover:bg-indigo-700 transition-colors duration-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      View Project
    </a>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="relative py-20 overflow-hidden">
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
          My Projects
        </motion.h3>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <ProjectCard
            icon={FaGamepad}
            title="Tournament Hub Nepal"
            description={`Tournament Hub Nepal is a platform designed to bring gamers
              together for competitive tournaments. Features include tournament creation
              & management, player registration & leaderboards, real-time updates,
              and secure authentication.`}
            link="https://tournamenthubnepal.vercel.app/"
          />

          <ProjectCard
            icon={FaCode}
            title="Js-Bin By Shreeshant Ghimire"
            description={`A responsive web application showcasing portfolio projects
              with detailed descriptions and demo links. Features an integrated
              contact form and regular content updates reflecting growth in web
              development.`}
            link="https://intern-mindrisers.vercel.app/"
          />

          <ProjectCard
            icon={FaFolder}
            title="Portfolio"
            description={`A modern portfolio website featuring responsive design,
              project showcases, and an integrated contact system. Built for
              optimal viewing across all devices with detailed project
              descriptions and demo links.`}
            link="https://portfolio-three-roan-24.vercel.app/"
          />

          <ProjectCard
            icon={FaCoffee}
            title="Coffee Clone"
            description={`A responsive coffee shop website clone demonstrating
              web development skills. Features detailed product descriptions,
              responsive design, and an integrated contact form for customer
              inquiries.`}
            link="https://coffeeclone.vercel.app/"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
