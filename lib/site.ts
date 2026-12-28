import type { Metadata } from "next";

export const siteUrl = "https://www.mohtasham.dev";
export const siteName = "Mohtasham Murshid Madani";
export const portfolioName = "Mohtasham's Portfolio";
export const contactEmail = "mohtashammurshid@gmail.com";
export const defaultTitle = `${portfolioName} | ${siteName}, Founder and Founding Engineer`;
export const defaultDescription =
  "Mohtasham Murshid Madani is a founder and founding engineer heading to San Francisco soon, exploring how artificial intelligence can change the way we live.";
export const rssPath = "/rss.xml";

export function toIsoDateTime(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value;
}

export function markdownPath(pathname: string) {
  const path = new URL(pathname, siteUrl).pathname.replace(/\/$/, "");
  return `${path}/index.md`;
}

export function pageAlternates(canonical: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical,
    types: {
      "application/rss+xml": rssPath,
      "text/markdown": markdownPath(canonical),
    },
  };
}
