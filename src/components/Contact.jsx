// src/components/Contact.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import right_arrow_white from "../assets/right-arrow-white.png";

const Contact = () => {
  const [result, setResult] = useState("");

  // helper to x-www-form-urlencoded encode for Netlify AJAX
  const encode = (data) =>
    Object.keys(data)
      .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k]))
      .join("&");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");

    const form = event.target;
    const data = {
      "form-name": "contact",
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
      "bot-field": form["bot-field"]?.value || "",
    };

    // Honeypot check
    if (data["bot-field"]) {
      setResult("Spam detected. Submission blocked.");
      return;
    }

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode(data),
      });
      setResult("Thanks! I’ll get back to you shortly.");
      form.reset();
    } catch (e) {
      setResult("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      id="contact"
      className="w-full px-[12%] py-16 scroll-mt-20 bg-[url('./assets/footer-bg-color.png')] bg-no-repeat bg-[length:90%_auto] bg-center dark:bg-none"
    >
      <h4 className="text-center mb-2 text-lg font-Ovo">Connect with me</h4>
      <h2 className="text-center text-5xl font-Ovo">Get in touch</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        I'd love to hear from you! Use the form below.
      </p>

      {/* Netlify Forms setup:
          - name="contact" + data-netlify + hidden form-name input
          - netlify-honeypot to reduce spam
      */}
      <motion.form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto"
      >
        {/* Required hidden input for Netlify */}
        <input type="hidden" name="form-name" value="contact" />

        {/* Honeypot (hidden from users) */}
        <p className="hidden">
          <label>
            Don’t fill this out if you’re human: <input name="bot-field" />
          </label>
        </p>

        {/* Optional subject sent with submission (kept from your version) */}
        <input
          type="hidden"
          name="subject"
          value="Portfolio contact — New submission"
        />

        <div className="grid grid-cols-auto gap-6 mt-10 mb-8">
          <input
            type="text"
            placeholder="Enter your name"
            className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
            required
            name="name"
          />
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
            required
            name="email"
          />
        </div>

        <textarea
          rows="6"
          placeholder="Enter your message"
          className="w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6 focus:border-purple-500 dark:bg-darkHover/30 dark:border-white/90"
          required
          name="message"
        />

        {/* Submit button (styling retained) */}
        <button
          type="submit"
          className="py-3 px-8 w-max flex items-center gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black transition dark:bg-transparent dark:border-[0.5px] dark:hover:bg-darkHover"
        >
          Submit now <img src={right_arrow_white} alt="" className="w-4" />
        </button>

        <p className="mt-4 text-center">{result}</p>
      </motion.form>
    </div>
  );
};

export default Contact;
