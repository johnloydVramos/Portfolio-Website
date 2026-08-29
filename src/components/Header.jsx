// src/components/Header.jsx
import React from "react";
import { motion } from "framer-motion";
import profile_img from "../assets/profile_main.png";
import hand_icon from "../assets/hand-icon.png";
import right_arrow_white from "../assets/right-arrow-white.png";
import download_icon from "../assets/download-icon.png";
import resume_pdf from "../assets/JOHNLOYD_RESUME_UPDATED.pdf";

const Header = () => {
  return (
    <div id="top" className="relative w-11/12 max-w-5xl text-center mx-auto min-h-[88vh] flex flex-col items-center justify-center gap-5 overflow-hidden">
      {/* animated blobs */}
      <div className="absolute inset-0 -z-10 blur-3xl opacity-60 pointer-events-none">
        <div className="blob absolute left-10 top-10 w-56 h-56 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 mix-blend-multiply dark:mix-blend-normal" />
        <div className="blob absolute right-10 bottom-10 w-40 h-40 rounded-full bg-gradient-to-br from-amber-400 to-rose-400 mix-blend-multiply dark:mix-blend-normal" />
        <div className="blob absolute left-1/2 top-1/3 w-32 h-32 rounded-full bg-gradient-to-br from-sky-400 to-purple-400 mix-blend-multiply dark:mix-blend-normal" style={{ animationDelay: "-4s" }} />
      </div>

      <motion.span
        initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-Ovo border border-purple-500/30 bg-purple-500/5 dark:bg-purple-400/10"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
        </span>
        Available for freelance work
      </motion.span>

      <motion.img
        src={profile_img} alt="Profile"
        initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .6 }}
        className="rounded-full w-40 sm:w-48 floatY shadow-lg shadow-purple-500/10 ring-4 ring-white/40 dark:ring-white/10"
      />

      <motion.h3 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .1, duration: .5 }}
        className="flex items-end gap-2 text-xl md:text-2xl mb-1 font-Ovo">
        Hi! I'm John Loyd Ramos
        <img src={hand_icon} alt="" className="w-6 animate-wiggle" />
      </motion.h3>

      <motion.h1 initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
        transition={{ delay: .2, duration: .6 }}
        className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">
        <span className="bg-gradient-to-r from-purple-600 via-fuchsia-500 to-orange-400 bg-clip-text text-transparent">
          Frontend Web Developer
        </span>{" "}
        based in Philippines
      </motion.h1>

      <motion.p initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }}
        transition={{ delay: .3, duration: .6 }}
        className="max-w-2xl mx-auto font-Ovo">
        Passionate Web Developer from Tagaytay, skilled in HTML, CSS, JavaScript, and WordPress, delivering responsive, high‑performance websites with precision.
      </motion.p>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}
        className="flex flex-col sm:flex-row items-center gap-4 mt-2">
        <a href="#contact"
           className="px-10 py-3 rounded-full text-white bg-gradient-to-r from-[#b820e6] to-[#da7d20] flex items-center gap-2 hover:scale-105 active:scale-95 hover:shadow-xl hover:shadow-purple-500/40 transition-all">
          contact me <img src={right_arrow_white} alt="" className="w-4" />
        </a>
        <a href={resume_pdf} download
           className="px-10 py-3 rounded-full border border-gray-500 bg-white dark:text-black flex items-center gap-2 hover:scale-105 active:scale-95 hover:shadow-lg transition-all">
          my resume <img src={download_icon} alt="" className="w-4" />
        </a>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-xs opacity-60 hover:opacity-100 transition"
      >
        <span className="font-Ovo">scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </motion.span>
      </motion.a>
    </div>
  );
};
export default Header;
