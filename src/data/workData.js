// src/data/workData.js
import soha_desktop from "../assets/soha_desk.jpeg";
import soha_mobile  from "../assets/soha_mobile_fill.jpeg";
import willow_desk       from "../assets/willow_desk.jpeg";   // ✅ added
import willow_mobile        from "../assets/willow_mobile.jpeg";
import grand_desk       from "../assets/grand_desk.jpeg";   // ✅ added
import grand_mobile        from "../assets/grands_mobile.jpeg";
import aspen_desk        from "../assets/aspen_desk.jpeg";
import aspen_mobile        from "../assets/aspen_mobile.jpeg";
import legacy_desk        from "../assets/legacy_desk.jpeg";
import legacy_mobile        from "../assets/legacy_mobile.jpeg";
import VTP_desk        from "../assets/VTP_desk.jpeg";
import VTP_mobile        from "../assets/VTP_mobile.jpeg";
import prosper_desk        from "../assets/prosper_desk.jpeg";
import prosper_mobile        from "../assets/prosper_mobile.jpeg";
import red_desk        from "../assets/red_desk.jpeg";
import red_mobile        from "../assets/red_mobile.jpeg";

export const workData = [
  {
    id: 1,
    title:"SohaBrands",
    category: "Wordpress, Elementor",
    image: soha_desktop,
    images: [soha_desktop, soha_mobile],
    description: "A fully custom website built from scratch using WordPress and Elementor, enhanced with custom scripts and CSS for a unique, high-performance experience. The design was translated pixel-perfect from Figma files, ensuring the final site matched the creative vision exactly. The build focused on responsiveness, cross-browser compatibility, and fast loading speeds, while maintaining a clean, modern UI tailored to the brand’s identity.",
    link: "https://sohabrands.com",
  },
  {
    id: 2,
    title:"Willow Painting",
    category: "Wordpress, Elementor",
    image: willow_desk,
    images: [willow_desk, willow_mobile],
    description: "Built with WordPress and Elementor, delivers a clean, modern design that highlights their top-rated painting services. Enhanced with Page Generator Pro for dynamic location pages, it’s optimized for speed, SEO, and a seamless user experience.",
    link: "https://willowpainting.com/",
  },
  {
    id: 3,
    title:"Grand Escapes",
    category: "Wordpress, Elementor",
    image: grand_desk,
    images: [grand_desk, grand_mobile ],
    description: "Grand Escapes’ luxury vacation ownership website, built with WordPress and Elementor, showcases high-end destinations and investment opportunities with an elegant, conversion-focused design. Optimized for performance and SEO, it blends immersive visuals with clear calls-to-action to attract discerning travelers and investors.",
    link: "https://grandescapes.com/",
  },
  {
    id: 4,
    title:"Aspen Physicians",
    category: "Wordpress, Elementor",
    image: aspen_desk,
    images: [aspen_desk, aspen_mobile],
    description: "Aspen Physicians — A sleek, professionally designed site emphasizing Aspen Physician Network’s integration, leadership, and specialty care offerings. Built in WordPress with Elementor, the design highlights mission-driven content, a clean leadership section, and intuitive navigation to specialties and member services. Developed a custom interactive map with filter functionality to help users quickly locate and explore network physicians by specialty or location.",
    link: "https://aspenphysicians.com/",
  },
    {
    id: 5,
    title: "legacy Music Studio",
    category: "Wordpress, Elementor",
    image: legacy_desk ,
    images: [legacy_desk , legacy_mobile],
    description: "Legacy Music Studio — A vibrant, user-centric website bringing the full music learning experience online. Designed in Figma and implemented via WordPress + Elementor, the site prominently features scheduling, lesson categories, studio services, and instructor bios, all wrapped in a performance-oriented visual style.",
    link: "https://legacymusicstudio.org/",
  },
   {
    id: 6,
    title: "VTP Capital",
    category: "Wordpress, Elementor",
    image: VTP_desk ,
    images: [VTP_desk , VTP_mobile],
    description: "VTP Capital — A crisp, business-forward site that reflects VTP’s global investment strategy across multiple sectors. Designed and developed in WordPress + Elementor, the site balances content on bridge lending, real estate, investment opportunities, and international operations—all presented with clean, strategic UI components.",
    link: "https://vtpcap.com/",
  },
   {
    id: 7,
    title: "Prosper Education Foundation",
    category: "Wordpress, Elementor",
    image: prosper_desk ,
    images: [prosper_desk , prosper_mobile],
    description: "Prosper Education Foundation — A warm, mission-driven site that showcases educational funding, events, programs, and leadership. Crafted in Figma with Elementor, the design highlights funding impact, scholarship cycles, volunteer opportunities, and board transparency in a structured layout.",
    link: "https://prospereducationfoundation.org//",
  },
   {
    id: 8,
    title: "Red Ridge",
    category: "Wordpress, Elementor",
    image: red_desk ,
    images: [red_desk , red_mobile],
    description: "Red Ridge — An engaging, heritage-rich site that conveys conservation, historical significance, and visionary planning. Built in WordPress + Elementor based on Figma prototypes, the design balances narrative on local ecology, historic architecture, and future development, with clear organization around mission, history, and preservation programs.",
    link: "https://redridgeokc.org/",
  },
];
