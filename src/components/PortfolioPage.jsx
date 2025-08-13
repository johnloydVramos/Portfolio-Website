import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { workData } from "../data/workData";
import ProjectCard from "./ProjectCard";
import close_white from "../assets/close-white.png";
import close_black from "../assets/close-black.png";

const PortfolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalData, setModalData] = useState(null);
  const [slide, setSlide] = useState(0);

  const categories = ["All", ...new Set(workData.map((w) => w.category))];

  const filteredWorks =
    selectedCategory === "All"
      ? workData
      : workData.filter((w) => w.category === selectedCategory);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setModalData(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (modalData) setSlide(0);
  }, [modalData]);

  const images =
    modalData?.images && modalData.images.length > 0
      ? modalData.images
      : modalData
      ? [modalData.image]
      : [];

  const goPrev = () => setSlide((s) => (s - 1 + images.length) % images.length);
  const goNext = () => setSlide((s) => (s + 1) % images.length);

  return (
    <div className="w-full px-[12%] py-20 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">Portfolio</h4>
      <h2 className="text-center text-5xl font-Ovo mb-12">All Projects</h2>

      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full border transition ${
              selectedCategory === cat
                ? "bg-purple-600 text-white border-purple-600"
                : "border-gray-500 hover:bg-lightHover dark:hover:bg-darkHover dark:text-white"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Works Grid - left aligned text */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 dark:text-black pt-5">
        {filteredWorks.map((work) => (
          <ProjectCard key={work.id} work={work} onOpen={setModalData} align="left" />
        ))}
      </div>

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
          className="px-6 py-2 rounded-full text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-95 active:scale-[.98] transition"
        >
          ← Back to My Work
        </Link>
      </div>

      {/* Modal */}
      {modalData && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4"
          onClick={(e) => e.target === e.currentTarget && setModalData(null)}
        >
         <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl">


            <div className="absolute inset-0 -z-10 backdrop-blur-xl bg-white/10 dark:bg-zinc-900/30" />
            <button
              className="absolute top-3 right-3 p-2 rounded-full bg-white/60 dark:bg-zinc-800/70 hover:scale-105 transition"
              onClick={() => setModalData(null)}
              aria-label="Close modal"
            >
              <img src={close_black} alt="" className="w-4 dark:hidden" />
              <img src={close_white} alt="" className="w-4 hidden dark:block" />
            </button>

            {/* Content */}
            <div className="grid md:grid-cols-2 bg-white/70 dark:bg-zinc-900/70">
              {/* Carousel */}
              <div className="relative bg-black/5 dark:bg-black/20">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500"
                    style={{ transform: `translateX(-${slide * 100}%)` }}
                  >
                    {images.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`${modalData.title} view ${i + 1}`}
                        className="w-full h-full object-contain aspect-[4/3]"
                        draggable="false"
                      />
                    ))}
                  </div>
                </div>

                {images.length > 1 && (
                  <>
                    <button
                      onClick={goPrev}
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-zinc-800/80 px-3 py-2 shadow hover:scale-105"
                      aria-label="Previous image"
                    >
                      ‹
                    </button>
                    <button
                      onClick={goNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-zinc-800/80 px-3 py-2 shadow hover:scale-105"
                      aria-label="Next image"
                    >
                      ›
                    </button>
                    <div className="absolute bottom-3 inset-x-0 flex justify-center gap-2">
                      {images.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setSlide(i)}
                          className={`h-2 rounded-full transition-all ${
                            i === slide ? "w-6 bg-purple-600" : "w-2 bg-white/70"
                          }`}
                          aria-label={`Go to slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Details */}
              <div className="p-6 md:p-7 flex flex-col">
                <h3 className="text-2xl font-bold mb-1">{modalData.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {modalData.description
                    ? modalData.description
                    : `${modalData.category} — Click below to see it live.`}
                </p>

                {images.length > 1 && (
                  <div className="flex gap-3 mb-5 overflow-x-auto pb-1">
                    {images.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`relative rounded-lg overflow-hidden border ${
                          i === slide ? "border-purple-600" : "border-transparent"
                        }`}
                        aria-label={`Preview ${i + 1}`}
                      >
                        <img src={src} alt="" className="w-20 h-16 object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex items-center gap-3">
                  <a
                    href={modalData.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 rounded-full text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-95 active:scale-[.98] transition"
                  >
                    Visit Site
                  </a>
                  {modalData.repo && (
                    <a
                      href={modalData.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 rounded-full border border-gray-400 hover:border-purple-600 transition dark:text-white"
                    >
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PortfolioPage;
