// src/components/Contact.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import right_arrow_white from "../assets/right-arrow-white.png";

const Contact = () => {
  const [result, setResult] = useState("");

const onSubmit = async (event) => {
  event.preventDefault();

  // read token injected by hCaptcha
  const token = event.target.querySelector('textarea[name="h-captcha-response"]')?.value;

  if (!token) { setResult("Please fill out captcha field"); return; }

  // also guard for missing access key (env not set)
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";
  if (!accessKey) { setResult("Missing Web3Forms access key on this build."); return; }

  setResult("Sending...");

  const formData = new FormData(event.target);
  formData.append("access_key", accessKey);
  formData.append("h-captcha-response", token);     // <- REQUIRED for validation

  // (optional) nicer email sender info
  formData.append("from_name", event.target.name?.value || "");
  formData.append("from_email", event.target.email?.value || "");

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  }).then(r => r.json());

  if (res.success) { setResult("Thanks! I’ll get back to you shortly."); event.target.reset(); }
  else { setResult(res.message || "Something went wrong."); }
};


  // hCaptcha loader
  function CaptchaLoader() {
    const captchadiv = document.querySelectorAll('[data-captcha="true"]');
    if (captchadiv.length) {
      captchadiv.forEach((item) => {
        if (!item.dataset.sitekey) item.dataset.sitekey = import.meta.env.VITE_HCAPTCHA_SITEKEY || "";
      });
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.async = true; script.defer = true;
      script.src = "https://js.hcaptcha.com/1/api.js?recaptchacompat=off";
      document.body.appendChild(script);
    }
  }
  useEffect(() => { CaptchaLoader(); }, []);

  return (
    <div id="contact" className="w-full px-[12%] py-16 scroll-mt-20 bg-[url('./assets/footer-bg-color.png')] bg-no-repeat bg-[length:90%_auto] bg-center dark:bg-none">
      <h4 className="text-center mb-2 text-lg font-Ovo">Connect with me</h4>
      <h2 className="text-center text-5xl font-Ovo">Get in touch</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">I'd love to hear from you! Use the form below.</p>

      <motion.form onSubmit={onSubmit} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-2xl mx-auto">
        <input type="hidden" name="subject" value="Portfolio contact — New submission" />

        <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
          <input type="text" placeholder="Enter your name"
                 className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
                 required name="name" />
          <input type="email" placeholder="Enter your email"
                 className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
                 required name="email" />
        </div>

        <textarea rows="6" placeholder="Enter your message"
                  className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6 focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
                  required name="message" />

        <div className="h-captcha mb-6 max-w-full" data-captcha="true"></div>

        <button type="submit"
                className="py-3 px-8 w-max flex items-center gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black transition dark:bg-transparent dark:border-[0.5px] dark:hover:bg-darkHover">
          Submit now <img src={right_arrow_white} alt="" className="w-4" />
        </button>
        <p className="mt-4 text-center">{result}</p>
      </motion.form>
    </div>
  );
};
export default Contact;
