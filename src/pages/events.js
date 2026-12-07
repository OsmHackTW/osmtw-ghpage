import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import useSWR from "swr";
import Layout from "../components/layouts/layout";
import { ExtLinkIcon } from "../components/util";
import PageMeta from "../components/metadata";
import PageHero from "../components/pageHero";
import HeaderAligned from "../components/headerAligned";

const EVENTS_BACKDROP =
  "image-set(url('/assets/images/events-backdrop.webp') type('image/webp'), url('/assets/images/events-backdrop.png') type('image/png'))";

const EventPage = () => (
  <Layout>
    <PageMeta
      keywords={["近期活動", "Upcoming Events"]}
      title="近期活動 Upcoming Events"
    />
    <PageHero
      backdrop={EVENTS_BACKDROP}
      eyebrow="Upcoming Events"
      title="近期活動"
      description="聚會、工作坊、地圖松及年會，新手老鳥都歡迎。有地圖、GIS 或開放資料活動要分享？在 OSMCal 上登錄，召集各路圖客！"
      descriptionEn="Meetups, workshops, mapathons and our annual conference — newcomers and veterans welcome. Got a Map, GIS or Open-data event? Share it on OSMCal!"
      primaryAction={{ href: "#events", label: "瀏覽活動列表" }}
      secondaryAction={{
        href: "https://osmcal.org/event/add/",
        label: "登錄地圖活動",
        external: true,
      }}
    />
    <HeaderAligned className="pt-12 pb-20">
      <section
        id="events"
        aria-labelledby="events-title"
        className="flex flex-col gap-5 scroll-mt-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <h2 id="events-title" className="text-3xl font-black">
            活動列表
          </h2>
          <a
            href="https://osmcal.org/?in=TW"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-600 underline underline-offset-2 hover:text-warabi-600 dark:text-neutral-400 dark:hover:text-warabi-200"
          >
            OSMCal 即時資料· Live from OSMCal
            <ExtLinkIcon />
          </a>
        </div>
        <OsmCalEvent />
      </section>
    </HeaderAligned>
  </Layout>
);

const fetcher = (...args) => fetch(...args).then((res) => res.json());

const IS_DEV = process.env.NODE_ENV === "development";
const DEV_STATES = ["live", "loading", "error", "empty", "dummy"];

const OsmCalEvent = () => {
  const { data, error } = useSWR(
    "https://osmcal.org/api/v2/events/?in=TW",
    fetcher,
  );
  const [devState, setDevState] = useState("live");

  let liveState = "list";
  if (error) liveState = "error";
  else if (!data) liveState = "loading";
  else if (data.length === 0) liveState = "empty";

  return (
    <>
      {IS_DEV ? (
        <DevStateToggle value={devState} onChange={setDevState} />
      ) : null}
      {/* min height ≈ 4 event cards so switching states doesn't jump the footer */}
      <div className="flex flex-col gap-5 min-h-[36rem]">
        <EventsView
          state={devState === "live" ? liveState : devState}
          events={data}
        />
      </div>
    </>
  );
};

const EventsView = ({ state, events }) => {
  switch (state) {
    case "error":
      return (
        <p className="text-lg font-semibold text-red-700 dark:text-red-400">
          發生未知的錯誤 Error while fetching :(
        </p>
      );
    case "loading":
      return <EventsLoading />;
    case "empty":
      return <p className="text-lg">好像還沒更新 Nothing shows here :(</p>;
    case "dummy":
      return (
        <ul className="flex flex-col">
          {DUMMY_EVENTS.map((event) => (
            <EventCard key={event.id} event={event} now={DUMMY_NOW} />
          ))}
        </ul>
      );
    default:
      return (
        <ul className="flex flex-col">
          {events.slice(0, 10).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </ul>
      );
  }
};

// Dev-only: force the list into each state to style it without waiting on (or breaking) OSMCal.
const DevStateToggle = ({ value, onChange }) => (
  <div
    role="group"
    aria-label="Dev: event list state"
    className="flex flex-wrap items-center gap-2 px-3 py-2 rounded-md border border-dashed border-slate-400 text-sm dark:border-neutral-500"
  >
    <span className="font-mono text-xs text-slate-600 dark:text-neutral-400">
      DEV state
    </span>
    {DEV_STATES.map((state) => (
      <button
        key={state}
        type="button"
        aria-pressed={value === state}
        onClick={() => onChange(state)}
        className={`px-3 py-1 rounded-full font-mono text-xs ${value === state ? "bg-slate-800 text-white dark:bg-neutral-100 dark:text-neutral-900" : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-neutral-800 dark:text-neutral-200"}`}
      >
        {state}
      </button>
    ))}
  </div>
);

EventsView.propTypes = {
  state: PropTypes.oneOf(["list", ...DEV_STATES]).isRequired,
  events: PropTypes.arrayOf(PropTypes.object),
};
DevStateToggle.propTypes = {
  value: PropTypes.oneOf(DEV_STATES).isRequired,
  onChange: PropTypes.func.isRequired,
};

const EventCard = ({ event, now }) => (
  <li className="flex flex-row mb-4">
    <a
      href={event.url}
      className="cursor-pointer border-slate-200 text-slate-700 hover:bg-slate-50 shadow border select-none bg-white rounded-md flex flex-1 items-center p-4 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
    >
      <div className="flex-1 pl-1 md:mr-16">
        <div className="text-xl font-medium mb-2">
          {event.name}
          <ExtLinkIcon />
        </div>
        <div className="text-lg">
          {event.date.start.split("T")[0]}{" "}
          {event.date.start.split("T")[1].split("", 5)}
        </div>
        <div className="text-sm">{event.location?.venue}</div>
        <div className="text-sm">{event.location?.short}</div>
      </div>
      <EventStatus event={event} now={now} />
    </a>
  </li>
);

EventCard.propTypes = {
  now: PropTypes.number,
  event: PropTypes.shape({
    url: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    date: PropTypes.shape({ start: PropTypes.string.isRequired }).isRequired,
    location: PropTypes.shape({
      venue: PropTypes.string,
      short: PropTypes.string,
    }),
  }).isRequired,
};

const SOON_MS = 7 * 24 * 60 * 60 * 1000;

const STATUS = {
  cancelled: {
    label: "活動取消",
    className: "bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-100",
  },
  today: {
    label: "本日舉辦",
    className:
      "bg-green-100 text-green-800 dark:bg-green-900/60 dark:text-green-100",
  },
  soon: {
    label: "不日舉辦",
    className:
      "bg-aozora-100 text-aozora-900 dark:bg-aozora-800 dark:text-aozora-50",
  },
};

// Status from OSMCal's start/end against the reader's clock; events more than a week out get no pill.
const eventStatus = (event, now = Date.now()) => {
  if (event.cancelled === true) return STATUS.cancelled;
  const start = Date.parse(event.date.start);
  const end = Date.parse(event.date.end ?? event.date.start);
  // Starts today (reader's timezone), or a multi-day event still running.
  const startsToday =
    new Date(start).toDateString() === new Date(now).toDateString();
  if (startsToday || (start <= now && now <= end)) return STATUS.today;
  if (start > now && start - now <= SOON_MS) return STATUS.soon;
  return null;
};

const EventStatus = ({ event, now }) => {
  const status = eventStatus(event, now);
  return status ? (
    <div className="ml-2 shrink-0 flex">
      <div
        className={`px-2 py-1 inline-flex leading-5 font-semibold rounded-full ${status.className}`}
      >
        {status.label}
      </div>
    </div>
  ) : null;
};

EventStatus.propTypes = {
  now: PropTypes.number,
  event: PropTypes.shape({
    cancelled: PropTypes.bool,
    date: PropTypes.shape({
      start: PropTypes.string.isRequired,
      end: PropTypes.string,
    }).isRequired,
  }).isRequired,
};

const SkeletonCard = ({ widths }) => (
  <li className="flex flex-wrap items-center gap-3 mb-4 p-4 bg-white border border-slate-200 rounded-md shadow dark:bg-neutral-800 dark:border-neutral-700">
    <span className="flex flex-col gap-2.5 flex-1 min-w-0 p-1">
      {/* name, date, venue, area: mirrors the four lines of an OSMCal event card */}
      <span
        className="osmtw-skeleton block h-[22px] rounded-md"
        style={{ width: widths[0] }}
      />
      <span className="osmtw-skeleton block h-[18px] w-[28%] rounded-md" />
      <span
        className="osmtw-skeleton block h-3.5 rounded-md"
        style={{ width: widths[1] }}
      />
      <span
        className="osmtw-skeleton block h-3.5 rounded-md"
        style={{ width: widths[2] }}
      />
    </span>
    <span className="osmtw-skeleton block w-[84px] h-[30px] rounded-full" />
  </li>
);

const EventsLoading = () => (
  <>
    <div
      role="status"
      className="flex flex-wrap items-center gap-x-7 gap-y-5 px-8 py-7 rounded-md bg-[#f4f8f2] border border-[#d5e5cf] dark:bg-neutral-800 dark:border-neutral-700"
    >
      <svg
        width="120"
        height="88"
        viewBox="0 0 120 88"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          className="osmtw-loading-route"
          d="M6 70 C 30 50, 48 82, 72 62 S 104 40, 114 52"
          stroke="#9DC391"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse
          className="osmtw-loading-ripple"
          cx="60"
          cy="74"
          rx="16"
          ry="5"
          stroke="#4F7942"
          strokeWidth="1.5"
        />
        <ellipse
          className="osmtw-loading-shadow"
          cx="60"
          cy="74"
          rx="8"
          ry="2.5"
          fill="#24371E"
        />
        <g className="osmtw-loading-pin">
          <path
            d="M60 72 C 60 72, 44 54, 44 42 a16 16 0 0 1 32 0 C 76 54, 60 72, 60 72 Z"
            fill="#4F7942"
          />
          <circle cx="60" cy="42" r="6" fill="#FFFFFF" />
        </g>
      </svg>
      <div className="flex flex-col gap-1 flex-1 basis-64 min-w-0">
        <p className="text-[19px] font-bold text-warabi-700 dark:text-warabi-100">
          正在從 OSMCal 載入活動…
        </p>
        <p
          lang="en"
          className="text-[15px] text-slate-600 dark:text-neutral-400"
        >
          Loading upcoming events in Taiwan
        </p>
      </div>
    </div>
    <SkeletonList />
  </>
);

// [name, venue, area] line widths; the date line is fixed.
const SKELETON_WIDTHS = [
  ["55%", "30%", "40%"],
  ["42%", "24%", "34%"],
  ["48%", "28%", "38%"],
  ["38%", "26%", "44%"],
  ["66%", "22%", "36%"],
  ["52%", "20%", "46%"],
  ["35%", "32%", "38%"],
  ["58%", "27%", "33%"],
  ["62%", "25%", "48%"],
];
const SKELETON_COUNT = 5;

// First render uses the list order so the prerendered HTML hydrates cleanly; shuffle only after mount.
const SkeletonList = () => {
  const [rows, setRows] = useState(SKELETON_WIDTHS.slice(0, SKELETON_COUNT));
  useEffect(() => {
    const pool = [...SKELETON_WIDTHS];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setRows(pool.slice(0, SKELETON_COUNT));
  }, []);
  return (
    <ul aria-hidden="true" className="flex flex-col">
      {rows.map((widths) => (
        <SkeletonCard key={widths.join()} widths={widths} />
      ))}
    </ul>
  );
};

SkeletonCard.propTypes = {
  widths: PropTypes.arrayOf(PropTypes.string).isRequired,
};

// Dummy cards for the "dummy" dev state: fixed dates, judged against a fixed "now" so each status pill shows.
const DUMMY_NOW = Date.parse("2026-03-08T20:00:00+08:00");
const dummyEvent = ({
  id,
  name,
  start,
  end,
  venue,
  area,
  cancelled = null,
}) => ({
  id: `dummy-${id}`,
  name: `${name} (Dummy)`,
  url: "https://osmcal.org/?in=TW",
  cancelled,
  date: { start, end },
  location: { venue, short: area },
});

const DUMMY_EVENTS = [
  dummyEvent({
    id: "today",
    name: "OpenStreetMap x Wikidata Taipei",
    start: "2026-03-08T19:00:00+08:00",
    end: "2026-03-08T21:30:00+08:00",
    venue: "國立臺灣圖書館",
    area: "Zhongzheng, Taipei, Taiwan",
  }),
  dummyEvent({
    id: "soon",
    name: "地圖松：河川步道",
    start: "2026-03-11T14:00:00+08:00",
    end: "2026-03-11T18:00:00+08:00",
    venue: "國立臺灣文學館",
    area: "West Central, Tainan, Taiwan",
  }),
  dummyEvent({
    id: "cancelled",
    name: "督促小B作PTX導入工具大會",
    start: "2026-03-13T19:30:00+08:00",
    end: "2026-03-13T22:00:00+08:00",
    venue: "MozSpace",
    area: "Huashan, Taipei, Taiwan",
    cancelled: true,
  }),
  dummyEvent({
    id: "later",
    name: "COSCUP",
    start: "2046-04-01T10:00:00+08:00",
    end: "2026-04-07T18:00:00+08:00",
    venue: "國立臺灣科技大學",
    area: "Da'an, Taipei, Taiwan",
  }),
];

export default EventPage;
