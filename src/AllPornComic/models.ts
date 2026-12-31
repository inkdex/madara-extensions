// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

export const DOMAIN = "https://allporncomic.com";
export const DIRECTORY = "porncomic";
export const SEARCH_ID = "2";
export const DISCOVER_SORT: Record<string, string> = {
  new_series: "new-manga",
  recently_updated: "latest",
  currently_trending: "trending",
  most_popular: "views",
};

export type GenreResponse = { terms: [number, string][] };
export type PageMetadata = { page?: number };
