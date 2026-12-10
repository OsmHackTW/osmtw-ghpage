import { socialLinks } from "../config";

// FAQ page content (/faq). Answers are plain strings: the page turns URLs into links and `backticks` into <code>.
const faqSections = [
  {
    key: "general",
    title: "關於 OpenStreetMap",
    faqs: [
      {
        question: "OpenStreetMap 開放街圖是什麼？",
        answer:
          "OpenStreetMap（OSM、開放街圖）是一份由全球志願者共同建立、任何人都能編輯的世界地圖資料庫。它於 2004 年由英國的 Steve Coast 發起：當時英國官方圖資取得不易且費用高昂，於是他號召大家動手繪製一份自由的地圖。OSM 收錄的不只是道路，還包括建築、商店、步道、公車站牌與無障礙設施等各式地理資訊，並以開放的資料格式與《開放資料庫授權》（ODbL）釋出，任何人都能自由取用。專案的伺服器與基礎設施由非營利的 OpenStreetMap 基金會（OSMF）維運，各地社群則負責在地的繪製與推廣，例如台灣在地社群。如今許多導航、App、人道救援與學術研究都以 OSM 為基礎；和開放資料（Open Data）的精神一樣，這份地圖屬於每一個人。",
      },
      {
        question: "OSM 的地圖從哪裡來？",
        answer:
          "主要來自世界各地志願者的貢獻：實地踏查、上傳 GPS 軌跡、對照衛星或航空影像描繪道路與建築，以及匯入授權相容的開放資料。2010 年海地地震後，全球志願者在短時間內依據災後影像繪出當地詳細地圖，讓 OSM 在救災中嶄露頭角；同年 11 月，微軟宣布開放 Bing 空照影像供 OSM 繪圖使用，2017 年 Esri 亦開放其 World Imagery 衛星影像。此外，Mapillary、KartaView（原 OpenStreetCam）等街景平台的照片，可用以確認道路名稱、商戶、景點與交通標誌，持續加快全球圖資的完善。Panoramax 則是由 OSM 法國社群與法國國家地理研究院（IGN）共同發起的開源、去中心化街景平台，台灣社群亦架設了 Panoramax 台灣站 https://panoramax.osm.tw/ ，歡迎上傳你拍攝的街景照片。",
      },
      {
        question: "為什麼要用 OSM？",
        answer:
          "OSM 就像地圖版的維基百科——開放、透明、免費。相較於 Google Maps 等商業服務，它有幾個明顯的好處：一、資料可自由取用，不需付授權費，亦不受服務條款綁定，只要標示出處即可。二、資料屬於大眾，你可以下載整份圖資，自訂地圖樣式、離線使用，或結合自己的資料進行分析。三、由在地使用者共同維護，小巷、步道、無障礙設施等細節在許多地區往往更完整，發現錯誤亦能立即動手修正。四、每一筆修改都有公開紀錄，來源透明、可追溯。想把網站或 App 從商業地圖置換成 OSM，可以參考 https://switch2osm.org/。",
      },
      {
        question: "我要如何參與？",
        answer:
          "歡迎加入！參與的方式有很多種，依你的時間與興趣挑選即可。到 https://www.openstreetmap.org/ 註冊帳號後，就能用網頁版的 iD 編輯器直接修改地圖；發現錯誤但不想自己動手，亦可以在地圖上留下備註（Note），請其他貢獻者協助確認。出門時，可以用 StreetComplete、Every Door 等手機 App 順手補上店家營業時間、路面材質等資訊，或記錄 GPS 軌跡、拍攝街景照片上傳到 Panoramax 台灣站。第一次接觸的話，可以先看我們的入門指南 https://osm.tw/qsg ，或參加近期的社群活動 https://osm.tw/events ，現場有夥伴可以帶你上手，非常歡迎新手！",
      },
      {
        question: "你們是 OSM 品牌或專櫃的客服嗎？",
        answer:
          "不是哦，不是這樣喔。開放街圖台灣社群（OSMTW、OSM台灣）是由志願者組成的在地社群，並未販售任何商品，亦與其他簡稱「OSM」的公司、品牌或店家無關。如有購物、發票或售後服務等問題，請洽詢原購買通路或品牌官方客服。另外提醒：本社群不會主動致電或傳訊息處理訂單、退款或分期付款，亦不會要求你操作 ATM、網路銀行，或提供信用卡、帳號密碼等資料。若有人自稱是「OSM 客服」提出上述要求，極可能是詐騙，請立即停止聯繫，並撥打 165 反詐騙諮詢專線查證。",
      },
    ],
  },
  {
    key: "commercial",
    title: "使用與商業應用",
    faqs: [
      {
        question: "OSM 可以用在商業用途嗎？",
        answer:
          "當然可以！OSM 資料採用《開放資料庫授權》（ODbL），無論個人、教育、商業或政府用途皆可自由使用，無須註冊或申請，亦不收取任何授權費用，只需遵守兩項條件：一、必須標示出處（見下一題）。二、「相同方式分享」：如果你修改或擴充了 OSM 資料（及衍生之資料庫）並提供給組織以外的人使用，這份資料亦必須以 ODbL 授權。用 OSM 資料做成的地圖、圖片、影片或商品屬於「製成品」（Produced Work），可以用你自己的條款授權，但若有人索取，你要提供製成品所用的 OSM 資料與衍生資料庫；沒改過資料的話，請對方到 openstreetmap.org 取得即可。只在自己或公司內部使用、沒有對外公開，則不需要分享任何東西。修改後的資料不強制回饋給 OSM，但我們非常歡迎你直接貢獻回地圖上！",
      },
      {
        question: "我發現有網路上標示來源的方法不盡相同，哪一種才是正確的？",
        answer:
          "依照 OSM 基金會（OSMF）的標示指引，出處必須寫明「OpenStreetMap」，並讓人知道資料採 ODbL 授權；最簡單的做法，是把「OpenStreetMap」連結到 https://www.openstreetmap.org/copyright 。若地圖是你用 OSM 資料自行繪製的，官方指引建議採用「Map data from OpenStreetMap」；傳統寫法「© OpenStreetMap contributors」與「© OpenStreetMap」亦仍然有效。不論採用哪種寫法，文字都必須清楚易讀，並考量字體大小、顏色對比與顯示時間。網頁上的互動地圖，出處通常標在地圖角落，傳統上是右下角。完整規範請見 https://osmfoundation.org/wiki/Licence/Attribution_Guidelines （僅提供英語）。如需使用中文標示，台灣社群建議採用「地圖資料源於 OpenStreetMap 貢獻者」、「地圖資料源於開放街圖貢獻者」、「© OpenStreetMap 貢獻者」或「© 開放街圖貢獻者」，但此非 OSMF 官方指引。",
      },
      {
        question: "我想把 OSM 地圖截圖放進網頁、簡報或電子刊物，要怎麼標示？",
        answer:
          "在圖片上標示「Map data from OpenStreetMap」或「© OpenStreetMap」，可以的話把文字連結到 https://www.openstreetmap.org/copyright 。通常放在右下角，但放在圖上任何位置都可以。同一份文件裡有多張截圖時，標示一次即可。如果截圖範圍小於一萬平方公尺、地圖要素少於 100 個，或只是小縮圖、小圖示，則不需要標示。",
      },
      {
        question:
          "我想把 OSM 地圖印在傳單上，還可以加上其他語言的標籤嗎？需要申請授權嗎？",
        answer:
          "可以！而且毋須申請。在 OSM 地圖上疊加自己的標籤、圖示或其他語言文字，是在製作「製成品」，並沒有修改 OSM 資料庫，所以只要標示出處即可。印刷品沒辦法點連結，因此除了出處文字「Map data from OpenStreetMap」或「© OpenStreetMap」（擇一）之外，還須同時印出網址 `openstreetmap.org/copyright`。出處可以放在地圖旁，或依刊物慣例放在註腳、致謝頁。",
      },
      {
        question: "我想設計成海報印刷販售，可以嗎？",
        answer:
          "可以！在地圖旁標示「Map data from OpenStreetMap」或「© OpenStreetMap」（擇一），並須同時印出網址 `openstreetmap.org/copyright`。海報作為商品販售時，包裝和銷售處（例如商品網頁）亦要標示出處。詳細授權說明可以參考 https://www.openstreetmap.org/copyright/zh-TW",
      },
      {
        question:
          "我想把 OSM 地圖印在衣服或包包上販售，可以嗎？出處又要標在哪裡？",
        answer:
          "可以！依照 OSMF 的標示指引，使用 OSM 資料的實體商品，要在包裝和銷售處（例如商品網頁、店內標價卡）標示出處，並盡可能在商品本身標示，例如吊牌或洗標。出處文字為「Map data from OpenStreetMap」或「© OpenStreetMap」（擇一），並須同時印出網址 `openstreetmap.org/copyright`，文字必須清晰可辨。",
      },
      {
        question:
          "影音作品（例如電視節目、電影、廣告或網路影片）用到 OSM 地圖，要怎麼標示？",
        answer:
          "出處文字為「Map data from OpenStreetMap」或「© OpenStreetMap」（擇一），標示位置則依地圖在作品中的份量而定。OSM 地圖是次要角色時（例如劇情片中出現的地圖），可標在地圖上、片尾字幕或線上影片的說明欄；標在片尾或說明欄時，須同時附上網址 `openstreetmap.org/copyright`。OSM 地圖是作品的主要內容時，除了在片尾或說明欄附上網址，畫面中的地圖亦須標示（通常放在角落）；只要停留足夠時間、清楚可讀即可，鏡頭移動或縮放時不必全程顯示。至於拍攝時剛好入鏡的他人地圖（例如路人筆電上的畫面），只要不刻意修掉原有的出處標示，便無須另外處理。",
      },
      {
        question: "OSM 官網的地圖圖磚可以免費用在我的商業網站或 App 嗎？",
        answer:
          "不建議，流量大的網站或 App 尤其不該直接使用。OSM 的「資料」是免費的，但官方圖磚伺服器（`tile.openstreetmap.org`）靠捐款維持，是為了支援專案與社群而提供，並非商業圖磚服務。若仍要使用，必須遵守圖磚使用政策並正確標示出處：https://operations.osmfoundation.org/policies/tiles/ 。商業或高流量用途，我們強烈建議自行架設圖磚伺服器，或改用以 OSM 資料提供圖磚服務的商業廠商。",
      },
      {
        question: "我可以販售 OSM 資料，或用 OSM 資料做成的資料嗎？",
        answer:
          "可以，收費多少由你決定。但源自 OSM 的資料仍必須以 ODbL 授權，買方因此有權再轉發，甚至免費提供給其他人。換句話說，你能收費的是整理、加工與服務的價值，而不是資料本身的獨家使用權。",
      },
      {
        question:
          "我可以拿 OSM 來比對、檢查自己的圖資嗎？會不會因此要用 ODbL 分享？",
        answer:
          "可以，只要是「比對」而不是「複製」就不會構成。比對後若要修改自己的資料，修改內容要來自你自己的實地查證，或你直接取得的非 OSM 來源。例如發現路名不一致，就到現場確認路名；發現行政界線不同，就回頭查官方的原始資料。簡單說：可以比，不能抄！",
      },
      {
        question: "我可以向 OSM 基金會申請其他授權，或請他們簽署授權同意書嗎？",
        answer:
          "恐怕沒辦法。OSM 基金會（OSMF）與全體貢獻者有約定，只能以 ODbL 授權釋出資料，無法個別豁免或改用其他授權；各筆資料的著作權亦仍屬於貢獻者本人。授權同意書常見的所有權移轉、全面豁免、賠償與保證等條款，OSMF 亦都無法簽署。其實多數情況下，只要依 ODbL 正確標示出處就能合法使用，便毋須要另外簽同意書。",
      },
      {
        question: "這些說明算法律意見嗎？我想確認自己的使用方式是否符合授權。",
        answer:
          "上述有關授權之說明係整理自 OSM 基金會（OSMF）之授權常見問答及標示指引，僅供一般參考，並不構成任何法律意見，亦不保證適用於閣下之個別情形。如需確認特定使用方式是否符合授權條款，請諮詢或聘請法律顧問。OSMF 就常見使用情境訂有社群指引：https://osmfoundation.org/wiki/Licence/Community_Guidelines ，完整授權常見問答請參閱 https://osmfoundation.org/wiki/Licence/Licence_and_Legal_FAQ （僅提供英語版本）。指引未涵蓋之問題，可依 OSMF 聯絡頁面 https://osmfoundation.org/wiki/Contact 所列方式去函洽詢（僅提供英語版本）；惟相關信箱由 OSMF 志願者處理，恕無法保證回覆時限，寄出後 60 日內未獲回覆前，請勿重複去函。",
      },
    ],
  },
  {
    key: "accuracy",
    title: "資料準確度與編輯",
    faqs: [
      {
        question: "我發現地圖上的點位位置不對、有偏移，怎麼辦？",
        answer:
          "這是已知的歷史問題——台灣 OSM 早期使用的空照圖有座標偏移，導致部分舊資料位置不準。目前可以參考 NLSC 開放資料地圖、各縣市政府公開的地址點位，搭配現地實察來修正偏移或新增正確點位。如果不確定怎麼做，歡迎到社群發問！",
      },
      {
        question: "我們機構想使用 OSM，但很多點位精準度不足，怎麼改善？",
        answer: `歡迎直接登入編輯！如果還不熟悉 OSM 編輯器，可以到 Facebook 社團「OpenStreetMap 台灣」發問，社群夥伴很樂意協助你上手。${socialLinks.facebookGroup}`,
      },
      {
        question: "我是店家，網路上的店家資訊有誤，可以請你們幫忙更正嗎？",
        answer:
          "OSM 的資料由所有人共同編輯，社群不代為修改特定店家的資訊。你可以到 https://www.openstreetmap.org/ 註冊後自行更新名稱、地址、營業時間等，或在地圖上留下備註請社群協助確認：https://www.openstreetmap.org/note/new 。另外，Google 搜尋結果和 Google 地圖上的商家資訊來自 Google，不是 OSM，請透過 Google 商家檔案更正。星級評等、宣傳文案這類內容亦不屬於地圖資料。",
      },
    ],
  },
  {
    key: "technical",
    title: "技術問題",
    faqs: [
      {
        question: "我的程式呼叫經緯度轉地址 API 被封 IP 了，怎麼辦？",
        answer:
          "這通常是短時間內呼叫頻率太高，觸發了伺服器的自動防護機制。建議在測試或正式環境中加入適當的呼叫間隔，避免對公共 API 造成過大負擔。被封後通常等一段時間會自動解除。",
      },
      {
        question: "我的網站用了 OSRM API 算路徑，一直出現 502、503 錯誤",
        answer:
          "502/503 通常是伺服器端的問題。台灣社群有維護部分服務，可以到社群回報狀況。要注意的是，OSM 的基礎硬體是由英國的 OpenStreetMap Foundation 負責，台灣社群主要負責在地推廣與技術協助，無法直接處理全球基礎設施的問題。",
      },
      {
        question: "我網站上的 OSM 地圖突然變空白，是 API 改版了嗎？",
        answer:
          "先檢查瀏覽器的開發者工具看有沒有錯誤訊息。常見原因是 Leaflet 套件的載入來源失效——例如從 https://npmcdn.com/ 載入可能會收到 HTTP 403。換一個有效的 CDN 來源通常就能解決。",
      },
      {
        question: "我一直進不了 OSM 的製圖編輯頁面",
        answer:
          "有可能是 OSM 官方伺服器正在維護。可以到官方社區論壇查看最新狀況：https://community.openstreetmap.org/",
      },
      {
        question: "我要在網站外嵌 OSM 地圖，有什麼要注意的？",
        answer:
          "建議確認 Leaflet 和圖磚來源的載入連結是否正常，並參考 Leaflet 官方文件的範例。另外記得在地圖上標示出處「© OpenStreetMap contributors」，這是使用 OSM 資料的基本要求。",
      },
    ],
  },
  {
    key: "content",
    title: "內容與安全問題",
    faqs: [
      {
        question: "OSM 地圖上標示了軍事設施（營區），這樣安全嗎？",
        answer:
          "這是 OSM 資料完整性的討論議題。台灣社群亦有收到民眾和相關單位的反映，但這類內容的最終決定權在英國的 OpenStreetMap Foundation，台灣社群無法代為決定移除。如果仍有顧慮，建議透過 OSM 官方社群管道反映。",
      },
      {
        question: "我想用 OSM，但不想在自己的地圖上顯示軍事設施，可以嗎？",
        answer:
          "可以。OSM 提供的是原始資料，要畫出哪些內容由你決定。軍事相關的地物通常標記為 `landuse=military` 或 `military=*`（例如營區、機場、靶場），你可以在兩個地方把它們拿掉：處理資料時就先排除，例如用 `osmium tags-filter` 過濾掉這些標籤；或是在地圖樣式裡隱藏對應的圖層與類別，例如 MapLibre 的向量圖磚樣式。要注意的是，直接使用別人已經算好的點陣圖磚（例如 OSM 官方圖磚）沒辦法挑選內容，想完全掌控就要用向量圖磚搭配自己的樣式，或自架圖磚。這只會改變你的地圖，不會刪除 OSM 上的資料。",
      },
      {
        question: "路上看到沒有標示的街景車，是在偷拍嗎？",
        answer:
          "不一定。除了 Google、Apple，還有許多圖資商、導航與自駕車公司、測量單位都在收集街景影像，車身不一定有明顯標示。開放社群亦有拍攝！志願者利用手機、行車紀錄器或環景相機記錄街景，上傳到開放的街景平台，用來協助畫地圖、確認路名與店家。這些平台會自動模糊人臉和車牌，對特定照片有疑慮亦可以在平台上回報。想了解或一起參與，可以看看台灣社群維護的 Panoramax 台灣站 https://panoramax.osm.tw/ ，以及 Mapillary https://www.mapillary.com/ 。",
      },
    ],
  },
  {
    key: "community",
    title: "社群與交流",
    faqs: [
      {
        question: "台灣 OSM 社群在哪裡交流？有 Matrix 嗎？",
        answer: `目前主要活躍的平台有：Telegram 群組（最即時）、Facebook 社團 ${socialLinks.facebookGroup}、郵件論壇（偶爾使用），以及 OSMF 官方論壇 https://community.openstreetmap.org/。曾經有 Matrix 房間，但使用率很低，現在已沒有在維護了。`,
      },
      {
        question: "有問題或想貢獻，怎麼聯絡台灣社群？",
        answer:
          "可以參考頁尾連結，或者到 https://openstreetmap.community/?map=23.68984,121.00137&zoom=7 找到台灣社群的聯絡資訊，或直接在 Facebook 社團發文提問，大家都很歡迎新朋友！",
      },
      {
        question: "我想參加社群活動，有人數限制嗎？要怎麼報名？",
        answer: `近期活動都列在 https://osm.tw/events （資料來自 OSMCal），每場的報名方式、需要填的資料寫在該活動的頁面上；亦可以留意 Facebook 粉絲專頁的活動公告 ${socialLinks.facebook} ，或直接問社群夥伴。人數上限依場地而定；如果是學校或團體一次帶多人參加，建議請先與主辦方或社群取得聯繫，方便安排座位與交流。`,
      },
      {
        question: "可以在社群活動上宣傳我們的活動或競賽嗎？",
        answer: `社群活動以 OpenStreetMap 與開放資料為主題。如果你的活動和地圖、開放資料相關，歡迎事先到 Telegram 群組或社群討論板 ${socialLinks.forum} 說明內容，由當次主辦人決定是否安排分享時間。請盡量提早聯絡，臨時詢問不一定排得進去。`,
      },
      {
        question: "我的 OSM 帳號被封鎖了，該怎麼辦？",
        answer:
          "登入後會看到封鎖說明，上面寫著原因、期限，以及執行封鎖的管理員。請先讀完說明；有疑問可以直接傳訊息給該管理員，或到 https://community.openstreetmap.org/ 說明情況，社群會協助你。",
      },
    ],
  },
];

// 還在GO!!! 是又怎樣?
const easterEggSection = {
  key: "easter",
  title: "🎸 一輩子的 FAQ",
  faqs: [
    {
      question: "畫地圖是一輩子的事嗎？",
      answer:
        "是一輩子喔，一輩子。你貢獻的每一條路、每一個節點，都永遠留在地圖上。這就是 OSM 的本質——不會消失的痕跡。",
    },
    {
      question: "那個……我可以加入 OSM 社群嗎？（貓貓喝水",
      answer:
        "貴安，當然可以。歡迎你。一直都可以加入的——不需要問，直接來就好了。",
    },
    {
      question: "我只是想畫地圖，為什麼要在意這麼多規則？（初華看手機",
      answer:
        "因為地圖不只是你的，是大家的。就像母雞卡說的——演奏不是為了自己，是為了那個當下所有在場的人。",
    },
    {
      question: "我想在社群裡扮演一個不同的角色，可以嗎？",
      answer:
        "面具戴上之後，舞台上的你就是另一個人了。OSM 不是只有畫地圖這一種角色——你可以寫程式、送 PR 給開源工具（像 iD 編輯器、JOSM）；可以做資料分析、把 OSM 資料做成有用的應用；可以寫文件、翻譯、辦活動、回答新手問題。每一種都是真實的貢獻，每一種面具下都是同一張地圖。",
    },
    {
      question: "社群裡有人在吵架，我該怎麼辦？（妳是來找我吵架的嗎.jpg",
      answer:
        "還真是高高在上啊。OSM 社群很大，每個人都有自己的堅持，靜靜看著就好。(對健康不好喔🙅) 吵完還是會繼續畫地圖的，這就是開源社群的一輩子。Per aspera ad astra.",
    },
    {
      question: "要怎麼舉報地圖被惡搞啊？這樣太不負責了吧？（不爽世",
      answer:
        '我早知道會這樣了，真的很莫名其妙。先試試在變更集（Changeset）留言跟對方溝通，有時候只是不小心畫錯。如果對方擺明惡意、或是長期濫用帳號，就要把證據交給 Data Working Group（DWG）——他們有權封鎖違規帳號。如果對方明顯惡意或長期濫用帳號，就應將證據交給 Data Working Group（DWG），他們有權封鎖違規帳號。請在使用者的個人資料頁點擊「檢舉此使用者」（或 "Report this user"），接著選擇「此使用者是破壞者」（或 "This user is a vandal"）來檢舉，系統將會通知 DWG 處理。記得附上違規內容和 Changeset 連結，這樣能更快完成處理哦。了解更多：https://wiki.openstreetmap.org/wiki/Zh-hant:Report_user/',
    },
    {
      question:
        "之前有個地圖專案做到一半，維護的人不見了……留下來的資料還有意義嗎？",
      answer:
        "有意義。OSM 的資料不會因為貢獻者消失就跟著消失——那些節點、道路、標記都還在，等著下一個人繼續。CRYCHIC 解散了，但音樂沒有消失，重女樂團就是從那裡長出來的。",
    },
    {
      question: "怎麼還沒傳完啊——我的 changeset 上傳一直轉圈，是卡住了嗎？",
      answer:
        "你等它三分鐘。OSM 伺服器有時候就是慢。不過如果你一次傳了幾千個節點，那建議下次拆小一點——大型 changeset 不只容易 timeout，社群審查起來亦很吃力，一旦出錯整批都要追。建議每次只上傳一個邏輯單位的修改（例如一條路、一個區域），並在 changeset 留言寫清楚改了什麼、資料來源是哪裡（記得不能用 Google Maps）。上傳完可以用 OSMCha https://osmcha.org/ 確認自己的變更有沒有問題。真的卡死的話，關掉重開編輯器，通常還是會傳上去的，別急。",
    },
    {
      question: "我在 OSM 社群裡感覺沒有存在感。Quid Faciam?",
      answer:
        "Fluctuat Nec Mergitur. 每一個你畫下的節點，都是存在過的證明。就算沒人注意到，地圖記得你來過。",
    },
  ],
};

export { faqSections, easterEggSection };
