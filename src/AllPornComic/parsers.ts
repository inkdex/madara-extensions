// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { DiscoverSection } from "@paperback/types";
import type { CheerioAPI } from "cheerio";

import type { MadaraGeneric } from "../generic/main";
import { MadaraParser } from "../generic/parsers";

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

  override async parseSearchResults($: CheerioAPI, source: MadaraGeneric) {
    for (const card of $(source.searchMangaSelector).toArray()) {
      const title = $(".mdr-sr-title a", card).text().trim();
      if (!title) throw new Error("No title found in search result");
      $(".mdr-sr-cover", card).attr("title", title);
    }
    return super.parseSearchResults($, source);
  }
}
