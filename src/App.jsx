import React, { useState } from "react";
import { motion } from "framer-motion";
import profilePic from "./assets/profile.jpg";

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        darkMode
          ? "bg-gradient-to-br from-black via-gray-900 to-gray-800 text-gray-200"
          : "bg-gradient-to-br from-white via-gray-100 to-gray-200 text-gray-900"
      }`}
    >
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 w-full z-50 backdrop-blur-xl border-b ${
          darkMode
            ? "bg-black/60 border-white/10"
            : "bg-white/70 border-black/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-blue-500">
            Mansoor Totakhil
          </h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 rounded-full bg-blue-500 text-white hover:scale-110 transition"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <header className="h-screen flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.img
            src={profilePic}
            alt="Mansoor Totakhil"
            className="w-72 h-72 mx-auto rounded-full border-4 border-blue-500 shadow-2xl mb-6"
            whileHover={{ scale: 1.08 }}
          />

          <h1 className="text-4xl md:text-6xl font-extrabold">
            Hi, I’m Mansoor Totakhil
          </h1>

          <p className="mt-4 text-xl text-yellow-500 italic">
            “Wish Is Our Success Is Your”
          </p>

          <p className="mt-4 max-w-xl mx-auto">
            18 Years Old • 12th Grade • React & Full-Stack Developer
          </p>
        </motion.div>
      </header>

      {/* ABOUT */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-extrabold text-blue-500 mb-6">
          About Me
        </h2>
        <p className="leading-relaxed">
          I am a passionate web developer with strong interest in modern UI,
          animations, and clean design. I build professional applications using
          React, Node.js, and MongoDB.
        </p>
      </section>

      {/* SKILLS */}
      <section className="py-20">
        <h2 className="text-4xl font-extrabold text-center text-blue-500 mb-10">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {["React", "React Native", "JavaScript", "HTML & CSS", "Node.js", "MongoDB"].map(skill => (
            <motion.span
              key={skill}
              whileHover={{ scale: 1.15 }}
              className={`px-8 py-3 rounded-full font-semibold shadow-lg ${
                darkMode
                  ? "bg-white/10 text-blue-400"
                  : "bg-black/10 text-blue-600"
              }`}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-extrabold text-center text-blue-500 mb-14">
          Experience
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["Web Developer", "1–3 Years Experience", "Modern React projects"],
            ["Frontend Specialist", "UI / UX", "Animations & layouts"],
            ["Full-Stack Learner", "Node & MongoDB", "APIs & databases"],
          ].map(([role, time, desc], i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`p-8 rounded-2xl shadow-xl ${
                darkMode
                  ? "bg-white/10"
                  : "bg-black/5"
              }`}
            >
              <h3 className="text-xl font-bold text-blue-500">{role}</h3>
              <p className="italic text-sm">{time}</p>
              <p className="mt-4">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-extrabold text-center text-blue-500 mb-14">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            ["PMS System", "Property Management System", "https://property-mangement.netlify.app/"],
            ["Cashier App", "Modern cashier system", "https://sami-cashier.netlify.app/"],
          ].map(([title, desc, link]) => (
            <motion.div
              key={title}
              whileHover={{ scale: 1.05 }}
              className={`p-8 rounded-2xl shadow-xl ${
                darkMode ? "bg-white/10" : "bg-black/5"
              }`}
            >
              <h3 className="text-2xl font-bold text-blue-500">{title}</h3>
              <p className="mt-4">{desc}</p>
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-6 px-8 py-3 bg-blue-500 text-white rounded-full hover:brightness-110 transition"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-20 text-center">
        <h2 className="text-4xl font-extrabold text-blue-500 mb-6">
          Contact Me
        </h2>
        <p>📧 musatotakhil400@gmail.com</p>
        <p>📞 +93 777811582</p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t">
        © 2025 Mansoor Totakhil — All Rights Reserved
      </footer>
    </div>
  );
}
