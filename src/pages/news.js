import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";
import Layout from "../components/layouts/layout";
import PageMeta from "../components/metadata";
import PageHero from "../components/pageHero";
import HeaderAligned from "../components/headerAligned";
import CommunityStrip from "../components/communityStrip";
import { ExtLinkIcon } from "../components/util";
import { socialLinks } from "../config";

const NEWS_BACKDROP =
  "image-set(url('/assets/images/news-backdrop.webp') type('image/webp'), url('/assets/images/news-backdrop.png') type('image/png'))";

// Static portal: only entry points to where news is published, so nothing here goes stale.
const SOURCES = [
  {
    href: socialLinks.forum,
    title: "社群公告與討論",
    description: "更多公告、提案和討論都在OSM社群論壇台灣板。",
    cta: "前往社群論壇",
    image: "/assets/images/news-forum.jpg",
    webp: "/assets/images/news-forum.webp",
    credit: "KOKUYO, CC BY-SA 4.0, via Wikimedia Commons",
  },
  {
    href: "https://weeklyosm.eu/zh/",
    title: "週刊OSM",
    description:
      "每週整理開放街圖的全球大小事，台灣華語版本由在地社群成員翻譯。",
    cta: "閱讀最新一期",
    image: "/assets/images/news-weeklyosm.png",
    webp: "/assets/images/news-weeklyosm.webp",
    logo: true,
    credit: "OSMWeekly",
  },
  {
    href: "/events",
    title: "台灣社群活動",
    description: "收錄包括定期聚會、工作坊、地圖松及年會等活動。",
    cta: "查看近期活動",
    image: "/assets/images/news-events.png",
    webp: "/assets/images/news-events.webp",
    credit: "MonicaMu, CC BY-SA 4.0, via Wikimedia Commons",
  },
];

const icon = (paths) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths}
  </svg>
);

const CHANNELS = [
  {
    href: socialLinks.facebook,
    title: "Facebook 粉絲專頁",
    description: "聚會照片、消息通知",
    icon: icon(
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
    ),
  },
  {
    href: socialLinks.forum,
    title: "OSM 社群論壇台灣板",
    description: "公告、提案與深入討論",
    icon: icon(
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.5 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5z" />
        <path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" />
      </>,
    ),
  },
  {
    href: socialLinks.mastodon,
    // Lets the Mastodon profile verify osm.tw once it lists the site
    verify: true,
    title: "Mastodon @openstreetmaptaiwan",
    description: "en.osm.town 上的社群動態",
    icon: icon(
      <>
        <path d="M21 8.5c0-4-2.7-5.2-2.7-5.2-1.4-.6-3.7-.9-6.3-.9h-.1c-2.6 0-4.9.3-6.3.9 0 0-2.7 1.2-2.7 5.2 0 .9 0 2 .1 3.2.2 3.9.8 7.8 4.6 8.8 1.7.5 3.2.5 4.4.5 2.2-.1 3.4-.8 3.4-.8l-.1-1.6s-1.5.5-3.3.4c-1.7-.1-3.5-.2-3.8-2.3v-.6s1.7.4 3.8.5c1.3.1 2.5-.1 3.7-.2 2.3-.3 4.4-1.7 4.6-3.1.4-2.2.4-5.3.4-5.3z" />
        <path d="M8 13V9.5a2 2 0 0 1 4 0V12m0 0V9.5a2 2 0 0 1 4 0V13" />
      </>,
    ),
  },
  {
    href: socialLinks.telegram,
    title: "Telegram 群組",
    description: "即時互動與提問交流",
    icon: icon(
      <>
        <path d="M22 2L11 13" />
        <path d="M22 2l-7 20-4-9-9-4 20-7z" />
      </>,
    ),
  },
  {
    href: socialLinks.mailingList,
    title: "郵件論壇 talk-tw",
    description: "透過電子郵件保持聯繫與協作",
    icon: icon(
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 7l9 6 9-6" />
      </>,
    ),
  },
  {
    href: socialLinks.hackmd,
    title: "HackMD 協作筆記",
    description: "會議記錄和活動筆記",
    icon: icon(
      <>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
        <path d="M16 13H8" />
        <path d="M16 17H8" />
        <path d="M10 9H8" />
      </>,
    ),
  },
  {
    href: socialLinks.github,
    title: "GitHub OsmHackTW",
    description: "社群開發的專案和工具",
    icon: icon(
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />,
    ),
  },
  {
    href: "https://blog.openstreetmap.org/",
    title: "OSM 官方部落格",
    description: "開放街圖基金會的最新消息",
    icon: icon(
      <>
        <path d="M4 11a9 9 0 0 1 9 9" />
        <path d="M4 4a16 16 0 0 1 16 16" />
        <circle cx="5" cy="19" r="1" />
      </>,
    ),
  },
];

const isInternal = (href) => href.startsWith("/");
const externalProps = { target: "_blank", rel: "noopener noreferrer" };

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

const SourceCard = ({
  href,
  title,
  description,
  cta,
  image,
  webp,
  credit,
  logo = false,
}) => {
  const internal = isInternal(href);
  const LinkTag = internal ? Link : "a";
  const fit = logo
    ? "max-w-[80%] max-h-[70%] object-contain"
    : "object-cover object-left-bottom";
  return (
    <LinkTag
      href={href}
      className="group grid grid-rows-subgrid row-span-4 gap-4 no-underline text-slate-900 dark:text-white"
      {...(internal ? {} : externalProps)}
    >
      <span className="relative flex items-center justify-center h-60 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 dark:border-neutral-700">
        <picture className="contents">
          <source srcSet={webp} type="image/webp" />
          <img
            src={image}
            alt={credit}
            className={`w-full h-full ${fit} duration-300 motion-safe:group-hover:scale-105`}
          />
        </picture>
        {credit ? (
          <span
            aria-hidden="true"
            className="absolute left-3 bottom-3 px-2.5 py-1 rounded-full bg-slate-900/70 text-[11px] text-white"
          >
            {credit}
          </span>
        ) : null}
      </span>
      <span className="text-[21px] font-bold leading-snug">{title}</span>
      <span className="text-[15px] leading-relaxed text-slate-600 dark:text-neutral-300">
        {description}
      </span>
      <span className="inline-flex items-center gap-2.5 text-[15px] font-bold text-warabi-600 group-hover:text-warabi-700 dark:text-warabi-200 dark:group-hover:text-warabi-100">
        {cta}
        <span className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-full bg-warabi-500 text-white">
          {internal ? <RightArrowIcon /> : <ExtLinkIcon />}
        </span>
      </span>
    </LinkTag>
  );
};

SourceCard.propTypes = {
  href: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  cta: PropTypes.string.isRequired,
  // JPG/PNG fallback for browsers without WebP
  image: PropTypes.string.isRequired,
  webp: PropTypes.string.isRequired,
  // Image credit, shown over the image and used as its alt text
  credit: PropTypes.string,
  // Logo: shown whole instead of cropped to fill the frame
  logo: PropTypes.bool,
};

const ChannelItem = ({
  href,
  title,
  description,
  icon: channelIcon,
  verify = false,
}) => (
  <li>
    <a
      href={href}
      {...externalProps}
      rel={verify ? `${externalProps.rel} me` : externalProps.rel}
      className="flex items-center gap-4 h-full p-4 rounded-2xl border border-slate-200 no-underline text-slate-900 hover:bg-slate-50 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800"
    >
      <span className="flex shrink-0 items-center justify-center w-16 h-16 rounded-[14px] bg-slate-100 text-aozora-800 dark:bg-neutral-800 dark:text-aozora-300">
        {channelIcon}
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[17px] font-bold">{title}</span>
        <span className="text-sm text-slate-600 dark:text-neutral-400">
          {description}
        </span>
      </span>
    </a>
  </li>
);

ChannelItem.propTypes = {
  href: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  // Adds rel="me" so the linked profile can verify this site
  verify: PropTypes.bool,
};

const NewsPage = () => (
  <Layout>
    <PageMeta
      keywords={["新聞公告", "週刊OSM", "社群頻道", "News", "Weekly OSM"]}
      title="新聞公告 News & Announcements"
      description="台灣開放街圖社群的消息來源：社群論壇公告、週刊OSM、近期活動，以及 Facebook、Mastodon、Telegram 等社群頻道。 Where the OpenStreetMap Taiwan community shares news: forum announcements, weeklyOSM, events and community channels."
    />
    <PageHero
      backdrop={NEWS_BACKDROP}
      eyebrow="News & Announcements"
      title="新聞公告"
      description="想知道社群最近在做什麼，我們都整理好了。"
      descriptionEn="Announcements, weekly news and events."
      primaryAction={{ href: "#sources", label: "看消息來源" }}
      secondaryAction={{
        href: socialLinks.forum,
        label: "前往討論板 Go to Community Forum",
        external: true,
      }}
    />
    <HeaderAligned className="pt-14 pb-24 flex flex-col gap-20">
      <section
        id="sources"
        aria-labelledby="sources-title"
        className="flex flex-col gap-8 scroll-mt-4"
      >
        <h2 id="sources-title" className="text-3xl font-black">
          消息來源
        </h2>
        <div className="grid gap-7 grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))]">
          {SOURCES.map((source) => (
            <SourceCard key={source.href} {...source} />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="channels-title"
        className="flex flex-wrap items-start gap-x-16 gap-y-10"
      >
        <div className="flex flex-col gap-3 flex-[1_1_300px] min-w-0">
          <h2 id="channels-title" className="text-3xl font-black">
            社群頻道
          </h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-neutral-300">
            近期消息、即時聊天與會議紀錄。
            <br />
            <span lang="en">Quick updates, chat and notes.</span>
          </p>
        </div>
        <ul className="grid gap-4 flex-[2_1_640px] min-w-0 grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))]">
          {CHANNELS.map((channel) => (
            <ChannelItem key={channel.href} {...channel} />
          ))}
        </ul>
      </section>
    </HeaderAligned>
    <CommunityStrip />
  </Layout>
);

export default NewsPage;
