// Community channel URLs, the single source for every page. Labels stay with each page, which words them for its own context.
const socialLinks = {
  forum: "https://community.openstreetmap.org/c/communities/tw/42",
  facebook: "https://www.facebook.com/openstreetmaptaiwan/",
  facebookGroup: "https://www.facebook.com/groups/OpenStreetMap.TW/",
  messenger: "https://m.me/openstreetmaptaiwan",
  mastodon: "https://en.osm.town/@openstreetmaptaiwan",
  telegram: "https://t.me/OSMTaiwan/",
  slack: "https://osm-tw.signup.team/",
  mailingList: "https://lists.openstreetmap.org/listinfo/talk-tw",
  hackmd: "https://hackmd.io/@osm-tw",
  github: "https://github.com/OsmHackTW/",
};

// Handles for platforms whose page tags need one; each must match its URL in socialLinks
const socialHandles = {
  mastodon: "@openstreetmaptaiwan@en.osm.town",
};

const config = {
  siteUrl: "https://osm.tw",
  title: "OpenStreetMap Taiwan 開放街圖台灣",
  author: {
    name: "開放街圖台灣社群",
    summary: "開放街圖在台灣的推動者",
    description:
      "由台灣各地地圖志工組成的在地社群，共同維護並改善 OpenStreetMap 台灣地區的地圖品質與覆蓋範圍。 A grassroots community of map volunteers across Taiwan, dedicated to improving and maintaining OpenStreetMap data for Taiwan.",
  },
  description:
    "台灣開放街圖社群的推廣網站，致力推廣 OpenStreetMap，善用在地知識與專業，共同為這份開源社群協作的全球自由地圖貢獻。 The OpenStreetMap Taiwan Community website, dedicated to promoting OpenStreetMap and harnessing local knowledge and expertise to contribute to the free, open-source, community-driven map of the world",
  // Accounts the community owns, for JSON-LD sameAs
  sameAs: [
    socialLinks.mastodon,
    socialLinks.github,
    socialLinks.facebook,
    socialLinks.hackmd,
  ],
  og: {
    image:
      "https://osm.tw/assets/images/Sticker_of_openstreetmap_taiwan_logo.jpg",
  },
};

export { socialLinks, socialHandles };
export default config;
