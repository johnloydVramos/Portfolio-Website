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
        {services.map((s) => (
          <motion.div
            key={s.title}
            variants={card}
            whileHover={{ y: -6, rotate: 0.001 }}   // tiny lift; rotate fixes subpixel jitter
            whileTap={{ scale: 0.98 }}
            className="border border-gray-300 rounded-2xl px-8 py-12 transition
                       dark:border-white/20 hover:bg-lightHover dark:hover:bg-darkHover
                       hover:shadow-black dark:hover:shadow-white"
          >
            <img src={s.icon} alt="" className="w-10" />
            <h3 className="text-lg my-4 text-gray-700 dark:text-white">{s.title}</h3>

            {/* animated highlight chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              {s.highlights.map((h) => (
                <motion.span
                  key={h}
                  variants={chip}
                  whileHover={{ y: -2 }}
                  className="text-xs px-3 py-1 rounded-full border border-gray-300 dark:border-white/30
                             text-gray-700 dark:text-white/90"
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
