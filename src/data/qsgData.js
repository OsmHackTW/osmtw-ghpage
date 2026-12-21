import { apps } from "./appsData";

// Role sections of the single-page QSG (/qsg). `task` is the jump-bar answer to 你想用開放街圖做什麼？; `group` splits map users from contributors.
// An item with `app` takes its name and link from appsData; the card keeps its own `desc`, and may override `title` or `href`.
const sections = [
  {
    id: "general",
    related: {
      route: "/applications/",
      label: "瀏覽更多應用程式與服務",
    },
    task: "導航找路",
    group: "use",
    eyebrow: "01 · Everyday users",
    title: "日常使用者",
    lead: "不用註冊、不用畫圖，這些 App 就用著 OSM 圖資。",
    items: [
      {
        app: "osmand",
        desc: "Android 與 iOS 的離線導航 App。",
      },
      {
        app: "umap",
        desc: "在 OSM 上製作自己的地圖，適合整理私人書籤。",
      },
      {
        app: "mapcomplete",
        desc: "OSM 比利時推出的主題地圖，可提案新主題。",
      },
      {
        app: "streetcomplete",
        desc: "回答簡單問題，順手補齊地圖資料。",
      },
    ],
  },
  {
    id: "hikers",
    task: "爬山健行",
    group: "use",
    eyebrow: "02 · Hikers",
    title: "健行者",
    lead: "頂天立地、上山下海時也能離線查路，這些地圖應用程式都使用 OSM 圖資。",
    items: [
      {
        app: "organic-maps",
        desc: "以 OSM 製作的離線地圖 App，適合登山與戶外路線。",
      },
      {
        app: "rudymap",
        title: "魯地圖",
        desc: "台灣社群成員開發的戶外地圖 App。",
      },
      {
        app: "opentopomap",
        desc: "以 OSM 資料製作的等高線地形圖。",
      },
      {
        app: "waymarked-trails",
        desc: "在地圖上疊加健行路線，全球都能看。",
        href: "https://hiking.waymarkedtrails.org/",
      },
      {
        app: "openandromaps",
        desc: "可下載的離線向量地圖，依地區下載後使用。",
      },
      {
        app: "oruxmaps",
        desc: "Android 戶外 App，支援離線地圖與軌跡記錄。",
      },
      {
        app: "greentracks",
        desc: "台灣的登山健行 App，查看與記錄路線。",
      },
      {
        app: "hiking-biji",
        desc: "台灣的健行社群網站，分享路線與經驗。",
      },
    ],
  },
  {
    id: "bikers",
    task: "騎車規劃路線",
    group: "use",
    eyebrow: "03 · Cyclists",
    title: "騎行者",
    lead: "規劃騎車路線，標出坡度、自行車道與路面狀況，就算沒有網路也能使用。",
    items: [
      {
        app: "brouter",
        desc: "以 OSM 資料規劃騎車與步行路線的工具。",
      },
      {
        app: "komoot",
        desc: "規劃騎車與健行路線，全球都能用。",
      },
      {
        app: "cyclosm",
        desc: "為騎車設計的 OSM 地圖樣式，標出自行車道與坡度。",
      },
      {
        app: "waymarked-trails",
        desc: "顯示自行車與登山車路線的地圖。",
      },
    ],
  },
  {
    id: "transit",
    task: "查大眾運輸",
    group: "use",
    eyebrow: "04 · Transit fans",
    title: "交通迷",
    lead: "火車、捷運、公車的路線與車站，一張地圖看完。",
    items: [
      {
        title: "Transport Map 交通地圖",
        desc: "OpenStreetMap.org 內建的地圖圖層，標出公車、火車、捷運的路線與站點，打開網站就能切換使用。",
        href: "https://www.openstreetmap.org/#layers=T",
        linkLabel: "openstreetmap.org：交通地圖圖層",
      },
      {
        app: "openrailwaymap",
        desc: "以 OSM 製作的鐵道地圖，標出軌道、車站與號誌。",
      },
      {
        app: "transitous",
        desc: "以開放資料規劃大眾運輸路線與班次。",
      },
      {
        title: "大眾運輸 Wiki",
        desc: "OSM Wiki 的大眾運輸頁面，整理如何標註站點與路線。",
        href: "https://wiki.openstreetmap.org/wiki/Public_transport",
        linkLabel: "OSM Wiki：Public transport",
      },
    ],
  },
  {
    id: "mapper",
    task: "開始畫地圖",
    group: "contribute",
    eyebrow: "05 · New mappers",
    title: "新手圖客",
    lead: "發現地圖有錯？只要花幾分鐘就能修好。三個步驟輕鬆上手。我已完全學會了畫圖～",
    items: [
      {
        eyebrow: "步驟 1",
        title: "申請 OpenStreetMap 帳號",
        desc: "有帳號就能用瀏覽器裡的 iD 編輯器直接修改地圖。",
        href: "https://www.openstreetmap.org/user/new",
        linkLabel: "openstreetmap.org",
      },
      {
        eyebrow: "步驟 2",
        title: "認識 OSM 三要素",
        desc: "所有地圖資料都由 Node（點）、Way（線）、Relation（關聯）組成。",
        href: "https://wiki.openstreetmap.org/wiki/Node",
        linkLabel: "OSM Wiki：Node",
      },
      {
        eyebrow: "步驟 3",
        title: "跟著 LearnOSM 練習",
        desc: "HOT 製作、台灣社群協力翻譯的初學者指南。或來參加社群活動，現場有人帶。",
        href: "https://learnosm.org/zh_TW/beginner/",
        linkLabel: "learnosm.org",
      },
      {
        eyebrow: "隨手加",
        title: "新增地圖備註",
        desc: "看到地圖上的錯誤卻不會改？在地圖上留言，交給社群處理。",
        href: "https://www.openstreetmap.org/note/new",
        linkLabel: "openstreetmap.org/note/new",
      },
    ],
  },
  {
    id: "intermediate",
    task: "進階編輯",
    group: "contribute",
    eyebrow: "06 · Skilled mappers",
    title: "熟手圖客",
    lead: "已經是個會編輯的中級大人？來了解如何批次修改與查詢資料，成為更快的高級大人。也可以回頭複習，順便發現一些好用的小功能。",
    items: [
      {
        title: "Map Features",
        desc: "OSM Wiki 的標籤目錄，查詢各種地物該用什麼標籤。",
        href: "https://wiki.openstreetmap.org/wiki/Map_features",
        linkLabel: "OSM Wiki：Map Features",
      },
      {
        app: "josm",
        desc: "功能完整的桌面編輯器，適合批次修改大量資料。",
      },
      {
        app: "overpass-turbo",
        title: "Overpass Turbo",
        desc: "用查詢語言搜尋地圖資料，找出需要修正的地方。",
      },
      {
        app: "osmcha",
        desc: "檢視地圖編輯紀錄（changeset），快速審查與找出可疑修改。",
      },
      {
        app: "osmose",
        desc: "自動檢查地圖錯誤，列出待修清單。",
      },
      {
        app: "resultmaps-notes",
        desc: "協助解決台灣各地的地圖備註。",
      },
      {
        app: "taginfo",
        desc: "查看各種標籤的使用量，幫你選擇常見的標籤。",
      },
      {
        app: "maproulette",
        desc: "小型的引導式修圖任務，不用先學編輯器。",
      },
      {
        app: "hot-tasking-manager",
        desc: "組織化的製圖專案，適合加入團體一起畫。",
      },
      {
        app: "mapillary",
        desc: "上傳街景照片，協助確認地圖上的地物。",
      },
      {
        app: "panoramax-tw",
        desc: "開源的街景照片平台，可上傳與瀏覽街景照片。台灣站由在地社群架設維護，儲存硬碟由熱心人士捐贈，主要收集台灣各地的街景。",
      },
    ],
  },
  {
    id: "developer",
    task: "開發應用",
    group: "contribute",
    eyebrow: "07 · Developers",
    title: "開發者",
    lead: "厭倦了看帳單臉色的地圖 API？全世界的志願者已經幫你把地圖畫好了，你只要負責 import。圖資免費又開放，只需註明出處即可；官方圖磚是公共財，請溫柔對待，重度使用還請自架！",
    items: [
      {
        title: "switch2osm",
        desc: "從商用地圖轉換到 OSM 的完整指南（英語）。",
        href: "https://switch2osm.org/",
        linkLabel: "switch2osm.org",
      },
      {
        app: "leaflet",
        desc: "輕量的開源網頁地圖函式庫。",
      },
      {
        title: "圖磚服務",
        desc: "MapTiler、Mapbox 有免費方案，也可以自架。",
        href: "https://switch2osm.org/providers/",
        linkLabel: "switch2osm.org/providers",
      },
      {
        app: "maplibre",
        desc: "開源的向量地圖渲染函式庫，用於網頁與 App。",
      },
      {
        app: "nominatim",
        desc: "地址與地名查詢（地理編碼）服務。",
      },
      {
        app: "osrm",
        desc: "路線規劃服務，計算行車與步行路線。",
      },
      {
        app: "geofabrik",
        desc: "提供各地區 OSM 資料下載，含台灣範圍，適合自架服務。",
      },
    ],
  },
];

const hostOf = (href) => new URL(href).hostname.replace(/^www\./, "");

const qsgSections = sections.map((section) => ({
  ...section,
  items: section.items.map(({ app, ...item }) => {
    if (!app) return item;
    const { name, href } = apps[app];
    const link = item.href ?? href;
    return { title: name, href: link, linkLabel: hostOf(link), ...item };
  }),
}));

export { qsgSections };
