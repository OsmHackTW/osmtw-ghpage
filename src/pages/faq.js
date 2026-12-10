import React, { useState } from "react";
import PropTypes from "prop-types";
import Layout from "../components/layouts/layout";
import PageMeta from "../components/metadata";
import AnchorBar from "../components/anchorBar";
import { SmartLink } from "../components/util";
import { faqSections, easterEggSection } from "../data/faqData";

// Answers are plain strings: URLs become links, `backticked` text (OSM tags, commands) becomes <code>.
function renderAnswer(text) {
  const parts = text.split(/(https?:\/\/[^\s）。，、]+|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.match(/^https?:\/\//)) {
      return (
        <SmartLink
          isExternal
          key={i}
          href={part}
          className="text--warabi hover:underline break-all"
        >
          {part}
        </SmartLink>
      );
    }
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={i}
          className="font-mono text-sm px-1 rounded bg-slate-100 dark:bg-neutral-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

const HINT_TEXTS = [
  "還差 4 次⋯⋯",
  "還差 3 次⋯⋯",
  "還差 2 次，你快發現了",
  "再一次！🎸",
];

const FaqSection = ({ list }) => (
  <div id={list.key} className="md:w-3/4 mx-auto space-y-4 py-6 scroll-mt-14">
    <h2 className="text-xl lg:text-3xl font-semibold text-slate-700 dark:text-white py-2">
      {list.title}
    </h2>
    {list.faqs.map((faq, i) => (
      <div key={i}>
        <h3 className="text-lg lg:text-xl text-slate-600 dark:text-warabi-100 py-3">
          {faq.question}
        </h3>
        <blockquote className="pl-4 text-l leading-loose text-justify border-l-4 border-slate-900 dark:border-neutral-100/50">
          {renderAnswer(faq.answer)}
        </blockquote>
      </div>
    ))}
  </div>
);

FaqSection.propTypes = {
  list: PropTypes.shape({
    key: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    faqs: PropTypes.arrayOf(
      PropTypes.shape({
        question: PropTypes.string.isRequired,
        answer: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};

const anchorSections = faqSections.map(({ key, title }) => ({
  id: key,
  label: title,
}));

const FaqPage = () => {
  const [titleClicks, setTitleClicks] = useState(0);
  const unlocked = titleClicks >= 5;
  const hintText = HINT_TEXTS[titleClicks - 1];

  return (
    <Layout>
      <PageMeta keywords={["常見問題", "FAQ"]} title="常見問題集 FAQs" />
      <AnchorBar sections={anchorSections} />
      <section className="antialiased text-slate-900 py-2 h-full flex items-center justify-center dark:text-neutral-200">
        <div className="w-full xl:w-8/12 mx-auto px-4 sm:px-8 mb-16">
          <div className="main-title my-8 md:my-12">
            <h1 className="sr-only">常見問題集 FAQs</h1>
            <button
              type="button"
              aria-label="常見問題集 FAQs"
              aria-expanded={unlocked}
              aria-controls="secret-faqs"
              className={`font-bold text-3xl md:text-5xl text-center w-full block select-none bg-transparent border-0 p-0 text-inherit ${unlocked ? "cursor-default" : "cursor-pointer"}`}
              onClick={() => {
                if (!unlocked) setTitleClicks((n) => n + 1);
              }}
            >
              <span aria-hidden="true">常見問題集 FAQs{unlocked && " 🎸"}</span>
            </button>
            <p
              key={titleClicks}
              aria-live="polite"
              aria-atomic="true"
              className={`text-center text-sm py-4 transition-opacity duration-500 ${hintText && !unlocked ? "text-slate-600 dark:text-neutral-400 animate-pulse" : "opacity-0 pointer-events-none"}`}
            >
              {hintText ?? "\u200b"}
            </p>
          </div>

          {/* 一輩子喔 */}
          <div
            id="secret-faqs"
            className={`transition-all duration-700 ease-in-out overflow-hidden ${unlocked ? "opacity-100 max-h-[9999px]" : "opacity-0 max-h-0"}`}
          >
            <FaqSection list={easterEggSection} />
          </div>

          {faqSections.map((list) => (
            <FaqSection key={list.key} list={list} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default FaqPage;
