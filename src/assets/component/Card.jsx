import React from "react";
import { FaLinkedin, FaGithub, FaFacebook, FaEnvelope, FaPhoneAlt, FaDownload } from "react-icons/fa";
import ProfileImg from "../images/Shreeshant_CV_Profile.png";

const Card = () => (
  <section id="card" className="relative py-20 overflow-hidden"> {/* Added id here */}
    <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-2xl shadow-xl border border-indigo-100 px-8 py-8 max-w-2xl mx-auto transition-transform hover:scale-105">
      <img
        src={ProfileImg}
        alt="Shreeshant Ghimire"
        className="w-28 h-28 rounded-full border-4 border-indigo-200 shadow-md object-cover mb-4 md:mb-0 md:mr-8"
      />
      <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl font-bold text-indigo-700 mb-1">Shreeshant Ghimire</h2>
        <p className="text-indigo-500 font-semibold mb-2">Web Developer</p>
        <span className="block text-sm text-gray-500 mb-4 italic">Learn, Communicate, Build Connection</span>
        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-2">
          <a
            href="https://www.linkedin.com/in/shreeshant-gmr-501468288/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-800 text-xl"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/ShreeshantGmr764"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-800 hover:text-black text-xl"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.facebook.com/shreeshant.ghimire"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-xl"
            aria-label="Facebook"
          >
            <FaFacebook />
          </a>
          <a
            href="mailto:ghimiresrishant764@gmail.com"
            className="text-indigo-600 hover:text-indigo-800 text-xl"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>
        <div className="flex flex-col items-center md:items-start gap-1 text-gray-700 text-sm mb-4">
          <span className="flex items-center gap-2"><FaPhoneAlt className="text-indigo-400" /> (+977) 9840001970</span>
          <span className="flex items-center gap-2"><FaEnvelope className="text-indigo-400" /> ghimiresrishant764@gmail.com</span>
        </div>
        <div className="flex justify-center md:justify-start mb-2">
          <a
            href="https://docs.google.com/document/d/1iNietHwvitHWaf4UbqVkCJzxYqNej1rai84zSQt0GFY/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2 bg-indigo-600 text-white rounded-lg font-semibold shadow hover:bg-indigo-700 transition"
          >
            <FaDownload className="mr-2" /> Download CV
          </a>
        </div>
        <span className="block text-xs text-gray-400 mt-2">“Stay hungry. Stay foolish.”</span>
      </div>
    </div>
  </section>
);

export default Card;