// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { SearchResultItem, SourceManga, Tag } from "@paperback/types";
import { load, type Cheerio, type CheerioAPI } from "cheerio";
import type { Element } from "domhandler";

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
  constructor(private readonly listingImage: (image: Cheerio<Element>) => Promise<string>) {
    super();
  }

  override async parseMangaDetails($: CheerioAPI, mangaId: string, source: MadaraGeneric) {
    $(".mdr-ci-cover").addClass("summary_image");
    $("h1.mdr-ci-title").parent().addClass("post-title");

    const manga = await super.parseMangaDetails($, mangaId, source);
    const info = manga.mangaInfo;
    if (!info.primaryTitle) throw new Error("No title found on the details page");
    if (!info.thumbnailUrl) throw new Error("No cover found on the details page");
    info.shareUrl =
      $('link[rel="canonical"]').attr("href") ?? $('meta[property="og:url"]').attr("content");
    if ($(".mdr-ci-pill.status-end").length) info.status = "Completed";

    const labels = $(".mdr-ci-details dt");
    info.artist = labels
      .filter(':contains("Artist")')
      .next()
      .find("a")
      .toArray()
      .map((artist) => $(artist).text().trim())
      .join(", ");
    const tags = labels
      .filter(':contains("Genre")')
      .next()
      .find("a")
      .toArray()
      .map((genre) => ({
        id: this.idCleaner($(genre).attr("href") ?? ""),
        title: $(genre).text().trim(),
      }));
    info.tagGroups = [{ id: "genres", title: "Genres", tags }];
    return manga;
  }

  override parseChapterList($: CheerioAPI, sourceManga: SourceManga, source: MadaraGeneric) {
    const rows = $("li.wp-manga-chapter");
    if (!rows.length) {
      if ($(".mdr-ct-title small").text().trim() === "0") return [];
      throw new Error("Chapter list not found on the series page");
    }
    const chapters = super.parseChapterList($, sourceManga, source);
    if (chapters.length !== rows.length) throw new Error("Missing chapter ID");
    for (const [index, chapter] of chapters.entries()) {
      const title = rows.eq(index).find(".mdr-ct-name").text().trim();
      const number = title.match(/^(?:ch(?:apter)?\.?\s*)?(\d+(?:\.\d+)?)/i)?.[1];
      if (number) chapter.chapNum = Number(number);
      if (title) chapter.title = title;
    }
    return chapters;
  }

  async parseListing(body: string, kind: "search" | "discover") {
    const $ = load(body);
    const search = kind === "search";
    const cards = $(search ? ".mdr-sr-card" : ".page-item-detail");
    if (!cards.length && !(search && $(".mdr-sr-none").length)) {
      throw new Error(`No series cards found on the ${kind} page`);
    }

    const items: SearchResultItem[] = [];
    const usePostIds = getUsePostIds();
    for (const card of cards.toArray()) {
      const link = $(search ? ".mdr-sr-title a" : ".mdr-cg-title a", card);
      const cover = $(search ? ".mdr-sr-cover" : ".mdr-cg-cover", card);
      const mangaId = usePostIds
        ? (search ? $(card) : cover).attr("data-post-id")
        : link.attr("href")?.match(/\/porncomic\/([^/?#]+)\/?(?:[?#]|$)/)?.[1];
      const title = link.text().trim();
      if (!mangaId || (usePostIds && !/^\d+$/.test(mangaId))) {
        throw new Error("Invalid series ID in listing");
      }
      if (!title) throw new Error("No title found in listing");
      const rating = $(".mdr-sr-rate", card).text().trim();
      const chapter = $(".font-meta.chapter", card).first().text().trim();
      items.push({
        mangaId,
        title: Application.decodeHTMLEntities(title),
        imageUrl: encodeURI(await this.listingImage(cover.find("img"))),
        subtitle: rating ? `⭐${rating}` : chapter || undefined,
      });
    }
    return {
      items,
      hasNextPage: $(search ? ".mdr-sr-pager a.nextpostslink" : "a.nextpostslink").length > 0,
    };
  }
}
