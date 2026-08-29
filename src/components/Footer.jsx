import React from "react";
import { motion } from "framer-motion";
import logo_light from "../assets/logolight.png";
import logo_dark from "../assets/logo2dark.png";
import mail_icon from "../assets/mail_icon.png";
import mail_icon_dark from "../assets/mail_icon_dark.png";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-20"
    >
      {/* Logo */}
      <div className="text-center">
        <a href="#top" className="inline-block transition-transform hover:scale-105">
          <img
            src={logo_light}
            alt="Logo Light"
            className="w-36 mx-auto mb-2 dark:hidden"
          />
          <img
            src={logo_dark}
            alt="Logo Dark"
            className="w-36 mx-auto mb-2 hidden dark:block"
          />
        </a>

        {/* Email & Phone */}
        <div className="w-max flex flex-col items-center gap-1 mx-auto">
          <div className="flex items-center gap-2">
            <img src={mail_icon} alt="Mail Icon" className="w-6 dark:hidden" />
            <img
              src={mail_icon_dark}
              alt="Mail Icon Dark"
              className="w-6 hidden dark:block"
            />
            <a
              href="mailto:ramos.johnloyd2@gmail.com"
              className="transition-colors hover:text-purple-500 hover:underline"
            >
              ramos.johnloyd2@gmail.com
            </a>
          </div>
          <a
            href="tel:+639602648598"
            className="transition-colors hover:text-purple-500 hover:underline text-sm opacity-80"
          >
            +63 960 264 8598
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
        <p>© 2025 John Loyd Ramos. All rights reserved.</p>
        <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/john-loyd-ramos-32546a247/"
              className="transition-all hover:text-purple-500 hover:-translate-y-0.5 inline-block"
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.instagram.com/johnroams_/"
              className="transition-all hover:text-purple-500 hover:-translate-y-0.5 inline-block"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </motion.div>
  );
};

export default Footer;
