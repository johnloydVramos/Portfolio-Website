import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { workData } from "../data/workData";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalData, setModalData] = useState(null);

  const categories = ["All", ...new Set(workData.map((w) => w.category))];

  const filteredWorks =
    selectedCategory === "All"
      ? workData
      : workData.filter((w) => w.category === selectedCategory);

  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
  };
  const card = {
    hidden: { opacity: 0, y: 22, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="w-full px-[12%] py-20 scroll-mt-20">
      <motion.h4
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-2 text-lg font-Ovo"
      >
        Portfolio
      </motion.h4>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-center text-5xl font-Ovo mb-12"
      >
        All Projects
      </motion.h2>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`relative px-5 py-2 rounded-full border transition-all duration-300 ${
              selectedCategory === cat
                ? "bg-purple-600 text-white border-purple-600 shadow-md shadow-purple-500/30 scale-105"
                : "border-gray-500 hover:border-purple-500 hover:scale-105 hover:bg-lightHover dark:hover:bg-darkHover dark:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Works Grid - left aligned text */}
      <motion.div
        key={selectedCategory}
        variants={container}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 dark:text-black pt-5"
      >
        {filteredWorks.map((work) => (
          <motion.div key={work.id} variants={card} whileHover={{ y: -6 }}>
            <ProjectCard work={work} onOpen={setModalData} align="left" />
          </motion.div>
        ))}
      </motion.div>

      {/* Back to Homepage Work Section Button */}
      <div className="text-center mt-10">
        <Link
          to="/#work"
          onClick={() => {
            setTimeout(() => {
              const workSection = document.getElementById("work");
              if (workSection) workSection.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
          className="px-6 py-2 rounded-full text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-95 hover:shadow-lg hover:shadow-purple-500/30 active:scale-[.98] transition"
        >
          ← Back to My Work
        </Link>
      </div>

      <ProjectModal work={modalData} onClose={() => setModalData(null)} />
    </div>
  );
};

export default PortfolioPage;
