import React from "react";
import PropTypes from "prop-types";
import HeaderAligned from "./headerAligned";
import { ExtLinkIcon, MapAttribution } from "./util";

// Compact hero shared by secondary pages (/events, /news): faded OSM map texture, title, intro, two actions.
const DownArrowIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

const actionClass = {
  primary: "bg-warabi-600 hover:bg-warabi-700 text-white px-5 py-3",
  secondary:
    "bg-white hover:bg-warabi-50 text-warabi-600 border-[1.5px] border-warabi-500 px-5 py-[11px] dark:bg-neutral-900 dark:text-warabi-100 dark:border-warabi-300 dark:hover:bg-neutral-800",
};

const Action = ({ href, label, external = false, variant }) => (
  <a
    href={href}
    className={`inline-flex items-center gap-2 rounded-full font-bold no-underline duration-300 ${actionClass[variant]}`}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {label}
    {external ? <ExtLinkIcon /> : <DownArrowIcon />}
  </a>
);

export default function PageHero({
  backdrop,
  eyebrow,
  title,
  description,
  descriptionEn,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section
      aria-labelledby="page-hero-title"
      className="relative bg-osmtw-page-hero border-b border-slate-200 dark:border-neutral-700"
      style={backdrop ? { "--page-hero-image": backdrop } : undefined}
    >
      <HeaderAligned className="py-16 md:py-[72px] flex flex-col items-start gap-4">
        <p className="text-[15px] font-bold tracking-widest uppercase text-warabi-500 dark:text-warabi-200">
          {eyebrow}
        </p>
        <h1
          id="page-hero-title"
          className="text-4xl md:text-5xl font-black leading-tight text-slate-900 dark:text-white"
        >
          {title}
        </h1>
        <p className="max-w-xl text-[17px] leading-relaxed text-slate-700 dark:text-neutral-200">
          {description}
          {descriptionEn ? (
            <>
              <br />
              <span
                lang="en"
                className="text-[15px] text-slate-600 dark:text-neutral-400"
              >
                {descriptionEn}
              </span>
            </>
          ) : null}
        </p>
        <div className="flex flex-wrap gap-3 mt-2">
          <Action {...primaryAction} variant="primary" />
          {secondaryAction ? (
            <Action {...secondaryAction} variant="secondary" />
          ) : null}
        </div>
      </HeaderAligned>
      <MapAttribution />
    </section>
  );
}

const actionShape = PropTypes.shape({
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  external: PropTypes.bool,
});

Action.propTypes = {
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  external: PropTypes.bool,
  variant: PropTypes.oneOf(["primary", "secondary"]).isRequired,
};
PageHero.propTypes = {
  // CSS <image> value overriding the default map texture, e.g. an image-set(...)
  backdrop: PropTypes.string,
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.node.isRequired,
  descriptionEn: PropTypes.string,
  primaryAction: actionShape.isRequired,
  secondaryAction: actionShape,
};
