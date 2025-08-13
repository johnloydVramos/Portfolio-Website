// src/components/About.jsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import user_image from "../assets/logome.jpeg";
import circular_text from "../assets/circular-text.png";
import dev_icon from "../assets/programmer_10061736.png";
import code_icon from "../assets/code-icon.png";
import code_icon_dark from "../assets/code-icon-dark.png";
import edu_icon from "../assets/edu-icon.png";
import edu_icon_dark from "../assets/edu-icon-dark.png";
import project_icon from "../assets/project-icon.png";
import project_icon_dark from "../assets/project-icon-dark.png";
import vscode from "../assets/vscode.png";
import firebase from "../assets/firebase.png";
import figma from "../assets/figma.png";
import git from "../assets/git.png";
import mongodb from "../assets/mongodb.png";
import chatgpt_logo from "../assets/chatgpt-logo.png";
import zipwp_logo from "../assets/zipwp-logo.png";

const About = () => {
  const prefersReducedMotion = useReducedMotion();

  // Animation variants (respect “Reduce Motion”)
  const section = {
    hidden: { opacity: 0 },
    visible: prefersReducedMotion
      ? { opacity: 1 }
      : { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };
  const photoWrap = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
  };
  const chip = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

  const cards = [
    {
      light: code_icon,
      dark: code_icon_dark,
      title: "Languages",
      text: "HTML, CSS, React, Tailwind JavaScript, WordPress, WooCommerce, Shopify",
    },
    {
      light: edu_icon,
      dark: edu_icon_dark,
      title: "Education",
      text: "BSIT – Lyceum of the Philippines Laguna",
    },
    {
      light: project_icon,
      dark: project_icon_dark,
      title: "Projects",
      text: "Custom websites, queueing systems, record & judging tools",
    },
  ];

  // Tools → use objects so we have both the icon and the label
  const tools = [
    { icon: vscode, name: "Visual Studio Code" },
    { icon: firebase, name: "Firebase" },
    { icon: mongodb, name: "MongoDB" },
    { icon: figma, name: "Figma" },
    { icon: git, name: "Git" },
    { icon: chatgpt_logo, name: "ChatGPT" },
    { icon: zipwp_logo, name: "ZipWP" },
  ];

  return (
    <section id="about" className="w-full px-[12%] py-16 scroll-mt-20">
      {/* Title */}
      <header className="text-center">
        <motion.h4
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-2 text-lg font-Ovo opacity-80"
        >
          Introduction
        </motion.h4>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl font-Ovo"
        >
          About me
        </motion.h2>
      </header>

      {/* Content */}
      <motion.div
        variants={section}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2"
      >
        {/* Photo block */}
        <motion.div variants={photoWrap} className="relative mx-auto max-w-[420px]">
          <div className="rounded-[28px] bg-gradient-to-br from-purple-500/20 to-orange-400/20 p-1">
            <img
              src={user_image}
              alt="John Loyd Ramos"
              className="w-full rounded-[24px] object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="pointer-events-none absolute -right-4 -bottom-6 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-[0_8px_40px_rgba(149,0,162,0.18)] dark:bg-zinc-900">
            <img src={circular_text} alt="" className="h-full w-full animate-spin_slow" />
            <img
              src={dev_icon}
              alt=""
              className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2"
              style={{ top: "50%", left: "50%" }}
            />
          </div>
        </motion.div>

        {/* Text + facts */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.p variants={fadeUp} className="max-w-2xl font-Ovo leading-relaxed opacity-90">
            I’m a Frontend Web Developer focused on building clean, responsive experiences.
            At Creative Nomads LLC I delivered custom sites, integrated WooCommerce/Shopify,
            and shipped with builders like Elementor, Divi, Beaver Builder, and Breakdance.
          </motion.p>

         {/* Info cards */}
<motion.ul
  variants={section}
  className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-3"
>
  {cards.map((b, i) => (
    <motion.li
      key={i}
      variants={fadeUp}
      whileHover={{ y: -6, rotate: 0.001 }}
      className="
        flex flex-col items-center text-center
        sm:items-start sm:text-left
        rounded-2xl border border-black/10 p-6 backdrop-blur-sm transition
        hover:bg-white/60 hover:shadow-lg dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10
      "
    >
      {/* icons centered on mobile, left on sm+ */}
      <img
        src={b.light}
        alt=""
        className="mb-3 mt-1 w-8 mx-auto sm:mx-0 dark:hidden"
        aria-hidden="true"
      />
      <img
        src={b.dark}
        alt=""
        className="mb-3 mt-1 w-8 mx-auto sm:mx-0 hidden dark:block"
        aria-hidden="true"
      />

      <h3 className="mt-1 font-semibold">{b.title}</h3>
      <p className="mt-1 text-sm opacity-80">{b.text}</p>
    </motion.li>
  ))}
</motion.ul>


          {/* Tools */}
          <motion.h4 variants={fadeUp} className="mt-10 mb-4 font-Ovo opacity-80">
            Tools I use
          </motion.h4>
          <motion.ul
            variants={section}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            {tools.map((tool, i) => (
              <motion.li
                key={i}
                variants={chip}
                whileHover={{ y: -3 }}
                className="relative group flex h-12 w-12 items-center justify-center rounded-xl border border-black/10
                           transition dark:border-white/15 bg-white/60 dark:bg-white/5"
                aria-label={tool.name}
              >
                {/* icon */}
                <img src={tool.icon} alt={tool.name} className="h-6 w-6" />

                {/* tooltip */}
                <span
                  className="
                    pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2
                    px-2 py-1 rounded text-xs text-white bg-black/90
                    opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
                    transition whitespace-nowrap shadow
                  "
                  role="tooltip"
                >
                  {tool.name}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
