// src/components/ProjectModal.jsx
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import close_black from "../assets/close-black.png";
import close_white from "../assets/close-white.png";

const ProjectModal = ({ work, onClose }) => {
  const [slide, setSlide] = useState(0);

  const images =
    work?.images && work.images.length > 0 ? work.images : work ? [work.image] : [];

  useEffect(() => {
    setSlide(0);
  }, [work]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (work) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [work, onClose]);

  const goPrev = () => setSlide((s) => (s - 1 + images.length) % images.length);
  const goNext = () => setSlide((s) => (s + 1) % images.length);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5 dark:ring-white/10"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 -z-10 backdrop-blur-xl bg-white/10 dark:bg-zinc-900/30" />
            <button
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/60 dark:bg-zinc-800/70 hover:scale-110 active:scale-95 transition"
              onClick={onClose}
              aria-label="Close modal"
            >
              <img src={close_black} alt="" className="w-4 dark:hidden" />
              <img src={close_white} alt="" className="w-4 hidden dark:block" />
            </button>

            <div className="grid md:grid-cols-2 bg-white/70 dark:bg-zinc-900/70">
              {/* Carousel */}
              <div className="relative bg-black/5 dark:bg-black/20">
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]"
                    style={{ transform: `translateX(-${slide * 100}%)` }}
                  >
                    {images.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`${work.title} view ${i + 1}`}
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-zinc-800/80 px-3 py-2 shadow hover:scale-105 active:scale-95 transition"
                      aria-label="Previous image"
                    >
                      ‹
                    </button>
                    <button
                      onClick={goNext}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 dark:bg-zinc-800/80 px-3 py-2 shadow hover:scale-105 active:scale-95 transition"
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
                {work.category && (
                  <span className="w-max mb-3 text-xs font-medium px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-300 dark:bg-purple-400/10">
                    {work.category}
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-1">{work.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {work.description
                    ? work.description
                    : `${work.category} — Click below to see it live.`}
                </p>

                {images.length > 1 && (
                  <div className="flex gap-3 mb-5 overflow-x-auto pb-1 hide-scroll">
                    {images.map((src, i) => (
                      <button
                        key={i}
                        onClick={() => setSlide(i)}
                        className={`relative rounded-lg overflow-hidden border transition ${
                          i === slide ? "border-purple-600" : "border-transparent hover:border-purple-300"
                        }`}
                        aria-label={`Preview ${i + 1}`}
                      >
                        <img src={src} alt="" className="w-20 h-16 object-cover" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-auto flex items-center gap-3">
                  <span className="px-6 py-2 rounded-full text-gray-600 dark:text-gray-300 border border-gray-400 dark:border-gray-600">
                    Will show it upon interview
                  </span>
                  {work.repo && (
                    <a
                      href={work.repo}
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
