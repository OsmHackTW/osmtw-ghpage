import React from "react";
import PropTypes from "prop-types";
import { uriComponents } from "../../data/navData";
import { SmartLink } from "../util";

const linkHover =
  "text-neutral-200 underline-offset-2 transition-colors hover:text-white hover:underline";

const FooterLink = ({ title, path, isExternal, className }) => (
  <SmartLink
    href={path}
    isExternal={isExternal}
    className={`whitespace-pre-line font-medium ${linkHover} ${className}`}
  >
    {title}
  </SmartLink>
);

FooterLink.propTypes = {
  title: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
  isExternal: PropTypes.bool,
  className: PropTypes.string.isRequired,
};

function Footer() {
  return (
    <footer className="bg-neutral-800">
      <div className="max-w-7xl py-4 md:pt-16 m-auto text-neutral-200 flex flex-wrap">
        <div className="p-5 w-full md:w-1/3">
          <div className="bg-warabi-600 text-white p-3 mb-4">
            <div className="text-2xl md:text-lg lg:text-2xl font-medium mb-2">
              OpenStreetMap Taiwan
            </div>
            <div className="text-2xl md:text-lg lg:text-2xl font-bold">
              開放街圖台灣
            </div>
          </div>
          <div className="text-sm text-neutral-200 font-medium px-1 mb-6">
            OpenStreetMap 成立於 2004
            年，是內容自由且所有人都能夠編輯的世界地圖協作計劃。
            經過多年的發展，世界各地的地理圖資逐漸增加，部分地區圖資的詳細程度甚至可用以一般商業應用。
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 px-1 my-2">
            {uriComponents.footerLink.infoLinks.map((link) => (
              <li key={link.title}>
                <FooterLink
                  {...link}
                  className="inline-flex items-start min-h-11 py-1 text-xs"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="p-5 w-full md:w-2/3 m-auto flex flex-wrap">
          {uriComponents.footerSection.map(({ title, list }) => (
            <section key={title} className="p-2 w-full my-4 md:w-1/3 md:my-0">
              <h2 className="text-xs uppercase underline tracking-widest text-neutral-100 font-medium mb-4">
                {title}
              </h2>
              <ul>
                {uriComponents.footerLink[list].map((link) => (
                  <li key={link.title}>
                    <FooterLink {...link} className="my-2 block text-sm" />
                  </li>
                ))}
              </ul>
              {list === "legalLinks" ? (
                <SmartLink
                  href="https://www.openstreetmap.org/copyright/zh-TW"
                  isExternal
                  className={`my-8 flex gap-2 text-xs font-medium ${linkHover}`}
                >
                  <span className="flex flex-col">
                    <span>開放街圖版權與授權條款</span>
                    <span>Copyright and License of OSM</span>
                  </span>
                </SmartLink>
              ) : null}
            </section>
          ))}
        </div>
      </div>
      {/* copyright section 版權告示 */}
      <div className="pt-1">
        <div className="flex px-3 m-auto py-4 border-t border-neutral-600 text-neutral-50 text-sm flex-col md:flex-row max-w-7xl">
          <div className="mt-2 ml-3">
            <div className="flex flex-col">
              <div>
                OpenStreetMap Taiwan Community 台灣開放街圖社群 2021–至今
              </div>
              <div className="py-4">
                <div className="text-neutral-400 text-xs pb-1">
                  除另有聲明外，本站文字內容均以 創用CC 姓名標示 4.0 國際
                  條款（CC BY 4.0）授權使用。
                </div>
                <div className="text-neutral-400 text-xs">
                  Contents are available under Creative Commons Attribution 4.0
                  International license unless otherwise noted.
                </div>
              </div>
            </div>
          </div>

          <div className="md:ml-auto mt-2 ml-2">
            <SmartLink
              isExternal
              className="text-neutral-400 hover:text-white hover:underline underline-offset-2 transition-colors text-xs font-medium"
              href="https://github.com/OsmHackTW/osmtw-ghpage/"
            >
              在 GitHub 上查看原始碼
            </SmartLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
