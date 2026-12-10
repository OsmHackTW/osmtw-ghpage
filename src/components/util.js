import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";

// common components 共通元件

const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" };

const ExtLinkIcon = () => (
  <svg
    className="inline-block w-4 xl:w-5 m-1"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
  </svg>
);

const RightArrowIcon = () => (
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
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// Internal routes go through next/link; external links open in a new tab and get the external-link icon.
const SmartLink = ({ href, isExternal = false, className, children }) =>
  isExternal ? (
    <a href={href} className={className} {...externalLinkProps}>
      {children}
      <ExtLinkIcon />
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );

SmartLink.propTypes = {
  href: PropTypes.string.isRequired,
  isExternal: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

// OSM credit pinned to the bottom-right of a map-backed hero; the parent must be `relative`.
const MapAttribution = () => (
  <p className="absolute right-0 bottom-0 px-2 py-0.5 rounded-tl-md bg-white/85 text-xs text-slate-700 dark:bg-neutral-900/85 dark:text-neutral-300">
    地圖資料 ©{" "}
    <a
      href="https://www.openstreetmap.org/copyright"
      {...externalLinkProps}
      className="text-aozora-800 underline dark:text-aozora-300"
    >
      OpenStreetMap 貢獻者
    </a>
  </p>
);

export {
  externalLinkProps,
  ExtLinkIcon,
  RightArrowIcon,
  SmartLink,
  MapAttribution,
};
