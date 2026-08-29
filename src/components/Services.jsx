import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import web_icon from "../assets/web-icon.png";
import mobile_icon from "../assets/mobile-icon.png";    // used for Automation & Data
import ui_icon from "../assets/ui-icon.png";            // used for WordPress & E‑commerce
import graphics_icon from "../assets/graphics-icon.png"; // used for Content & Maintenance

const Services = () => {
  // Respect OS “Reduce Motion” setting
  const prefersReducedMotion = useReducedMotion();

  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    visible: prefersReducedMotion
      ? { opacity: 1 }
      : {
          opacity: 1,
          transition: { staggerChildren: 0.08, delayChildren: 0.1 },
        },
  };
  const card = {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };
  const chip = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
  };

  // Focused services pulled from your resume strengths:
  // HTML/CSS/JS & responsive work; WordPress + WooCommerce/Shopify;
  // content maintenance; and Google Cloud automations with BigQuery/Apps Script/Cloud Functions. :contentReference[oaicite:0]{index=0}
  const services = [
    {
      icon: web_icon,
      title: "Responsive Web Development",
      highlights: ["HTML, CSS, JavaScript, React, Tailwind", "Performance & mobile compatibility", "Clean, accessible UI"],
    },
    {
      icon: ui_icon,
      title: "WordPress & E‑commerce",
      highlights: ["Elementor/Divi/Beaver/Breakdance", "WooCommerce & Shopify", "Theme customization & plugins"],
    },
    {
      icon: graphics_icon,
      title: "Content & Site Maintenance",
      highlights: ["CMS content updates", "Landing pages & blogs", "Ongoing support & QA"],
    },
    {
      icon: mobile_icon,
      title: "Automation & Data (Google Cloud)",
      highlights: ["BigQuery & Apps Script", "Cloud Functions integrations", "SQL‑based scoring & dashboards"],
    },
  ];

  return (
    <section id="services" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">What I offer</h4>
      <h2 className="text-center text-5xl font-Ovo">My services</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        I build responsive, high‑quality websites, specialize in WordPress & e‑commerce,
        keep content fresh with reliable CMS maintenance, and automate workflows with Google Cloud.
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="grid grid-cols-auto gap-6 my-10"
      >
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            variants={card}
            whileHover={{ y: -8 }}
            whileTap={{ scale: 0.98 }}
            className="group relative overflow-hidden border border-gray-300 rounded-2xl px-8 py-12 transition-all duration-300
                       dark:border-white/20 hover:border-purple-400 dark:hover:border-purple-400/60
                       hover:shadow-xl hover:shadow-purple-500/15"
          >
            {/* accent glow on hover */}
            <div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-purple-500/10 via-transparent to-fuchsia-500/10" />

            <span className="absolute top-6 right-7 text-4xl font-Ovo opacity-10 select-none">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="relative w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500/10 to-fuchsia-500/10 dark:from-purple-400/15 dark:to-fuchsia-400/15 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <img src={s.icon} alt="" className="w-6" />
            </div>
            <h3 className="text-lg my-4 text-gray-700 dark:text-white">{s.title}</h3>

            {/* animated highlight chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              {s.highlights.map((h) => (
                <motion.span
                  key={h}
                  variants={chip}
                  whileHover={{ y: -2 }}
                  className="text-xs px-3 py-1 rounded-full border border-gray-300 dark:border-white/30
                             text-gray-700 dark:text-white/90 transition-colors hover:border-purple-400 hover:text-purple-600 dark:hover:text-purple-300"
                >
                  {h}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Services;
