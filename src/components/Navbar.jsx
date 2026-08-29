// src/components/Navbar.jsx
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo_light from "../assets/logolight.png";
import logo_dark from "../assets/logo2dark.png";
import header_bg_color from "../assets/header-bg-color.png";
import moon_icon from "../assets/moon_icon.png";
import sun_icon from "../assets/sun_icon.png";
import arrow_icon from "../assets/arrow-icon.png";
import arrow_icon_dark from "../assets/arrow-icon-dark.png";
import menu_black from "../assets/menu-black.png";
import menu_white from "../assets/menu-white.png";
import close_black from "../assets/close-black.png";
import close_white from "../assets/close-white.png";

const Navbar = () => {
  const navRef = useRef();
  const navLinkRef = useRef();
  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => setMenuOpen(true);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    localStorage.theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
  };
useEffect(() => {
  const setNavHeight = () => {
    const h = navRef.current?.offsetHeight || 0;
    document.documentElement.style.setProperty('--nav-h', `${h}px`);
  };
  setNavHeight();
  window.addEventListener('resize', setNavHeight);
  return () => window.removeEventListener('resize', setNavHeight);
}, []);

  useEffect(() => {
    
    const onScroll = () => {
      if (window.scrollY > 50) {
        navRef.current.classList.add(
          "bg-white/60","backdrop-blur-xl","shadow-sm","dark:bg-zinc-900/60","dark:shadow-white/10"
        );
        navLinkRef.current.classList.remove("bg-white","shadow-sm","bg-opacity-50","dark:border","dark:border-white/50","dark:bg-transparent");
      } else {
        navRef.current.classList.remove(
          "bg-white/60","backdrop-blur-xl","shadow-sm","dark:bg-zinc-900/60","dark:shadow-white/10"
        );
        navLinkRef.current.classList.add("bg-white","shadow-sm","bg-opacity-50","dark:border","dark:border-white/50","dark:bg-transparent");
      }
    };
    window.addEventListener("scroll", onScroll);
    if (localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    } else document.documentElement.classList.remove("dark");
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuItems = ["Home","About me","Services","My Work","Contact me"];
  const hrefFor = (item) =>
    item === "Home" ? "/#top" : item === "About me" ? "/#about" : item === "Services" ? "/#services" : item === "My Work" ? "/#work" : "/#contact";

  return (
    <>
      <div className="fixed top-0 right-0 w-11/12 -z-10 translate-y-[-80%] dark:hidden">
        <img src={header_bg_color} alt="" className="w-full" />
      </div>

      <nav ref={navRef} className="w-full fixed px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between z-50">
        <a href="#top" className="transition-transform duration-300 hover:scale-105 active:scale-95">
          <img src={logo_light} alt="Logo" className="w-28 mr-14 dark:hidden" />
          <img src={logo_dark} alt="Logo" className="w-28 mr-14 hidden dark:block" />
        </a>

        <motion.ul
          ref={navLinkRef}
          initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-white shadow-sm bg-opacity-50 font-Ovo dark:border dark:border-white/50 dark:bg-transparent"
        >
          {menuItems.map((item, i) => (
            <motion.li key={item} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}>
              <a
                href={hrefFor(item)}
                className="relative transition-all hover:text-purple-500 before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-0 before:bg-gradient-to-r before:from-purple-500 before:to-fuchsia-500 hover:before:w-full before:transition-[width] before:duration-300"
              >
                {item}
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <div className="flex items-center gap-4">
          <button onClick={toggleTheme} className="transition-transform hover:rotate-12 active:scale-95">
            <img src={moon_icon} alt="" className="w-6 dark:hidden" />
            <img src={sun_icon} alt="" className="w-6 hidden dark:block" />
          </button>

          <a href="#contact"
             className="hidden lg:flex items-center gap-3 px-10 py-2.5 border border-gray-500 rounded-full ml-4 font-Ovo hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-purple-500/30 hover:border-purple-500 dark:border-white/50">
            Contact
            <img src={arrow_icon} alt="" className="w-3 dark:hidden" />
            <img src={arrow_icon_dark} alt="" className="w-3 hidden dark:block" />
          </a>

          <button className="block md:hidden ml-3 transition-transform hover:scale-110 active:scale-95" onClick={openMenu}>
            <img src={menu_black} alt="Menu" className="w-6 dark:hidden" />
            <img src={menu_white} alt="Menu" className="w-6 hidden dark:block" />
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                key="backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
                onClick={closeMenu}
              />
              <motion.ul
                key="drawer"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="flex md:hidden flex-col gap-4 py-20 px-10 fixed right-0 top-0 bottom-0 w-64 z-50 h-screen bg-rose-50 font-Ovo dark:bg-darkHover dark:text-white shadow-2xl"
              >
                <div className="absolute right-6 top-6 cursor-pointer" onClick={closeMenu}>
                  <img src={close_black} alt="Close" className="w-5 cursor-pointer dark:hidden" />
                  <img src={close_white} alt="Close" className="w-5 cursor-pointer hidden dark:block" />
                </div>
                {menuItems.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <a href={hrefFor(item)} onClick={closeMenu} className="block transition hover:text-purple-500 hover:translate-x-1">{item}</a>
                  </motion.li>
                ))}
              </motion.ul>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};
export default Navbar;
