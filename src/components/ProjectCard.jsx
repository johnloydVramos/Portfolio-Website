import React from "react";
import send_icon from "../assets/send-icon.png";

/**
 * Accepts a full `work` object from workData and gracefully handles:
 * - work.image (single)
 * - work.images: []  (array; [desktop, mobile?, ...])
 * - work.images: { desktop, mobile } (object)
 *
 * Optional props:
 * - onOpen(work): if provided, the card becomes a button that calls onOpen(work)
 * - href: override live link (falls back to work.link)
 * - className: extra classes for layout wrappers
 */

const getDesktop = (w) => {
  if (!w) return "";
  const imgs = w.images;
  if (Array.isArray(imgs)) return imgs[0] || w.image || "";
  if (imgs && typeof imgs === "object")
    return imgs.desktop || w.image || imgs.mobile || "";
  return w.image || "";
};

const getMobile = (w) => {
  if (!w) return null;
  const imgs = w.images;
  if (Array.isArray(imgs)) return imgs[1] || null;
  if (imgs && typeof imgs === "object") return imgs.mobile || null;
  return null;
};

const BrowserChrome = () => (
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute inset-0 rounded-xl ring-1 ring-black/5 shadow-[0_8px_40px_rgba(0,0,0,.08)] overflow-hidden" />
    <div className="h-8 bg-white/80 backdrop-blur flex items-center gap-2 px-3">
      <span className="w-3 h-3 rounded-full bg-red-400" />
      <span className="w-3 h-3 rounded-full bg-yellow-400" />
      <span className="w-3 h-3 rounded-full bg-green-400" />
      <div className="ml-3 flex-1 h-5 rounded bg-black/5" />
    </div>
  </div>
);

const PhoneFrame = ({ src, alt }) =>
  !src ? null : (
    <div className="absolute right-4 bottom-4 w-[34%] hidden sm:block">
      <div className="rounded-[28px] bg-black/90 p-2 ring-1 ring-black/40 shadow-[0_10px_30px_rgba(0,0,0,.3)]">
        <div className="rounded-[22px] overflow-hidden bg-black aspect-[9/19.5]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="w-full h-full object-cover"
            draggable="false"
          />
        </div>
      </div>
    </div>
  );

const ProjectCard = ({ work, href, onOpen, className = "" }) => {
  const title = work?.title || "Project";
  const category = work?.category || "";
  const liveHref = href || work?.link || "#";

  const desktopSrc = getDesktop(work);
  const mobileSrc = getMobile(work);

  const Wrapper = onOpen ? "button" : "a";
  const wrapperProps = onOpen
    ? { type: "button", onClick: () => onOpen(work) }
    : { href: liveHref, target: "_blank", rel: "noopener noreferrer" };

  return (
    <Wrapper
      {...wrapperProps}
      className={[
        "group block relative w-full rounded-xl overflow-hidden bg-gray-100 aspect-[4/3]",
        "focus:outline-none focus:ring-2 focus:ring-purple-500",
        "ring-1 ring-black/5 shadow-sm transition-all duration-300",
        "hover:shadow-xl hover:shadow-purple-500/15 hover:ring-purple-500/30",
        className,
      ].join(" ")}
      aria-label={`${title}${category ? ` — ${category}` : ""}`}
    >
      {/* Desktop screenshot */}
      {desktopSrc && (
        <img
          src={desktopSrc}
          alt={`${title} — desktop screenshot`}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          draggable="false"
        />
      )}

      {/* Browser / phone frames */}
      <BrowserChrome />
      <PhoneFrame src={mobileSrc} alt={`${title} — mobile screenshot`} />

      {/* Persistent title scrim (intensifies slightly on hover) */}
      <div
        className="
          pointer-events-none absolute inset-x-0 bottom-0 h-[46%]
          bg-gradient-to-t from-black/85 via-black/55 to-transparent
          opacity-95 group-hover:opacity-100 transition-opacity duration-300
        "
      />

      {/* Hover reveal: gradient wash + "View Details" cue */}
      <div
        className="
          pointer-events-none absolute inset-0 flex items-center justify-center
          bg-gradient-to-br from-purple-600/0 to-fuchsia-600/0
          group-hover:from-purple-600/40 group-hover:to-fuchsia-600/30
          opacity-0 group-hover:opacity-100 transition-opacity duration-300
        "
      >
        <span
          className="
            translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100
            transition-all duration-300 delay-75
            px-4 py-2 rounded-full bg-white/90 text-black text-sm font-medium shadow-lg
          "
        >
          View Details
        </span>
      </div>

      {/* Meta */}
      <div className="absolute left-4 right-4 bottom-4 flex items-center justify-between text-white">
        <div className="min-w-0">
          <h3 className="font-semibold leading-tight truncate drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
            {title}
          </h3>
          {category && (
            <p className="text-white/85 text-sm truncate drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)]">
              {category}
            </p>
          )}
        </div>
        <span className="grid place-items-center w-9 h-9 rounded-full bg-white text-black shadow transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:rotate-45">
          <img src={send_icon} alt="" className="w-5" />
        </span>
      </div>
    </Wrapper>
  );
};

export default ProjectCard;
