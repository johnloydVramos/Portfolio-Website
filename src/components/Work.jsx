// src/components/Work.jsx
import React from "react";
import { motion } from "framer-motion";
import { workData } from "../data/workData";
import ProjectCard from "./ProjectCard";

const Work = () => {
  const latestWorks = workData.slice(0, 4);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const card = {
    hidden: { opacity: 0, y: 22, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <section id="work" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">My portfolio</h4>
      <h2 className="text-center text-5xl font-Ovo">My latest work</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        Welcome to my web development portfolio! Explore projects showcasing my front‑end expertise.
      </p>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-auto my-12 gap-6"
      >
        {latestWorks.map((work) => (
          <motion.div key={work.id} variants={card} whileHover={{ y: -6, rotate: 0.001 }}>
            <ProjectCard work={work} />
          </motion.div>
        ))}
      </motion.div>

      {/* Show More */}
      <a
        href="/portfolio"
        className="w-max flex items-center justify-center gap-2 text-gray-700 border-[0.5px] border-gray-700 rounded-full py-3 px-10 mx-auto my-16 hover:bg-lightHover duration-500 dark:text-white dark:border-white dark:hover:bg-darkHover"
      >
        Show more
  
      </a>
    </section>
  );
};

export default Work;
