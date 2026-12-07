import React from "react";
import PropTypes from "prop-types";
import Head from "next/head";
import { useRouter } from "next/router";
import config, { socialLinks, socialHandles } from "../config";

export default function PageMeta({ title, description, keywords }) {
  const {
    title: siteTitle,
    siteUrl,
    sameAs,
    description: siteDescription,
    author,
    og,
  } = config;
  // This page's own URL (query and hash dropped), so pages aren't marked as copies of the homepage
  const pageUrl = `${siteUrl}${useRouter().asPath.split(/[?#]/)[0]}`;

  return (
    <Head>
      <title>{title ? `${title} | ${siteTitle}` : siteTitle}</title>
      {/* <!-- Basic Meta Tags --> */}
      <meta name="description" content={description ?? siteDescription} />
      <meta name="author" content={author.name} />
      {keywords ? <meta name="keywords" content={keywords.join(", ")} /> : null}
      <meta name="theme-color" content="#4f7942" />
      <meta name="format-detection" content="telephone=no" />
      {/* <!-- Open Graph / Facebook --> */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteTitle} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={title} />
      <meta
        property="og:description"
        content={description ?? siteDescription}
      />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:image" content={og.image} />
      <meta property="og:image:width" content="929" />
      <meta property="og:image:height" content="523" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta
        property="og:image:alt"
        content={`${siteTitle} - ${author.summary}`}
      />
      {/* <!-- Twitter Card --> */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={pageUrl} />
      <meta name="twitter:title" content={title} />
      <meta
        name="twitter:description"
        content={description ?? siteDescription}
      />
      <meta name="twitter:image" content={og.image} />
      <meta
        name="twitter:image:alt"
        content={`${siteTitle} - ${author.summary}`}
      />
      {/* <!-- Mastodon: author credit on link previews, and rel="me" so the profile can verify the site --> */}
      <meta name="fediverse:creator" content={socialHandles.mastodon} />
      <link rel="me" href={socialLinks.mastodon} />
      {/* <!-- Canonical URL --> */}
      <link rel="canonical" href={pageUrl} />
      {/* <!-- JSON-LD Structured Data --> */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteTitle,
            description: siteDescription,
            url: siteUrl,
            inLanguage: ["zh-TW", "en"],
            publisher: {
              "@type": "Organization",
              name: author.name,
              url: siteUrl,
              logo: {
                "@type": "ImageObject",
                url: og.image,
                width: 929,
                height: 523,
              },
            },
            sameAs,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: author.name,
            url: siteUrl,
            logo: og.image,
            description: author.description,
            foundingDate: "2010",
            sameAs,
          }),
        }}
      />
    </Head>
  );
}

PageMeta.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.arrayOf(PropTypes.string),
};
