import React, { useState } from "react";
import PropTypes from "prop-types";

// common components 共通元件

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

const EnIcon = () => (
  <span className="text-xs text-slate-600 dark:text-neutral-400">(英語)</span>
);

const Accordion = ({ title, content }) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="shadow-md border rounded my-4">
      <button
        type="button"
        className="flex w-full justify-between p-4 leading-normal duration-700"
        onClick={() => setIsActive(!isActive)}
      >
        <div className="block-inline">{title}</div>
        <div className="text-lg block-inline">{isActive ? "-" : "+"}</div>
      </button>
      {isActive ? (
        <div className="overflow-hidden border-l-2 bg-slate-50 border-indigo-500 leading-normal">
          <div className="p-5">{content}</div>
        </div>
      ) : null}
    </div>
  );
};

const Pre = ({ content }) => (
  <span className="font-mono bg-indigo-50 mx-0.5">{content}</span>
);

Accordion.propTypes = {
  title: PropTypes.node.isRequired,
  content: PropTypes.node.isRequired,
};

Pre.propTypes = {
  content: PropTypes.node.isRequired,
};

// OSM credit pinned to the bottom-right of a map-backed hero; the parent must be `relative`.
const MapAttribution = () => (
  <p className="absolute right-0 bottom-0 px-2 py-0.5 rounded-tl-md bg-white/85 text-xs text-slate-700 dark:bg-neutral-900/85 dark:text-neutral-300">
    地圖資料 ©{" "}
    <a
      href="https://www.openstreetmap.org/copyright"
      className="text-aozora-800 underline dark:text-aozora-300"
    >
      OpenStreetMap 貢獻者
    </a>
  </p>
);

export { ExtLinkIcon, EnIcon, Accordion, Pre, MapAttribution };
