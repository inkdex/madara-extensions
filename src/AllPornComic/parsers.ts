// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { DiscoverSection, SearchResultItem, Tag } from "@paperback/types";
import { load, type CheerioAPI } from "cheerio";

import { getUsePostIds } from "../generic/forms";
import type { MadaraGeneric } from "../generic/main";
import { MadaraParser } from "../generic/parsers";
import type { GenreResponse } from "./models";

export function parseGenres(body: string): Tag[] {
  const { terms } = JSON.parse(body) as GenreResponse;
  return terms.map(([id, title]) => {
    if (!id || !title) throw new Error("Missing genre ID or title");
    return { id: String(id), title: Application.decodeHTMLEntities(title) };
  });
}

export class AllPornComicParser extends MadaraParser {
  override async parseMangaDetails($: CheerioAPI, mangaId: string, source: MadaraGeneric) {
    $(".mdr-ci-cover").addClass("summary_image");
    $("h1.mdr-ci-title").parent().addClass("post-title");

    const manga = await super.parseMangaDetails($, mangaId, source);
    if (!manga.mangaInfo.primaryTitle) throw new Error("No title found on the details page");
    if (!manga.mangaInfo.thumbnailUrl) throw new Error("No cover found on the details page");
    return manga;
  }

  override parseDiscoverSections($: CheerioAPI, section: DiscoverSection, source: MadaraGeneric) {
    $("h3.mdr-cg-title").addClass("h5");
    return super.parseDiscoverSections($, section, source);
  }

  async parseSearchPage(body: string, source: MadaraGeneric) {
    const $ = load(body);
    if (!$(".mdr-sr").length) throw new Error("Search results page not found");

    const items: SearchResultItem[] = [];
    const usePostIds = getUsePostIds(source.usePostIds);
    for (const card of $(source.searchMangaSelector).toArray()) {
      const link = $(".mdr-sr-title a", card);
      const mangaId = usePostIds
        ? $(card).attr("data-post-id")
        : this.idCleaner(link.attr("href") ?? "");
      const title = link.text().trim();
      if (!mangaId) throw new Error("No series ID found in search result");
      if (!title) throw new Error("No title found in search result");
      const rating = $(".mdr-sr-rate", card).text().trim();
      items.push({
        mangaId,
        title: Application.decodeHTMLEntities(title),
        imageUrl: encodeURI(await this.getImageSrc($(".mdr-sr-cover img", card), source)),
        subtitle: rating ? `⭐${rating}` : undefined,
      });
    }
    return { items, hasNextPage: $(".mdr-sr-pager a.nextpostslink").length > 0 };
  }
}
