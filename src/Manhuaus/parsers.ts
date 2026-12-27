/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyright © 2026 Inkdex */

import {
  ContentRating,
  DiscoverSectionType,
  type Chapter,
  type DiscoverSection,
  type DiscoverSectionItem,
  type SourceManga,
} from "@paperback/types";
import type { CheerioAPI } from "cheerio";

import { getUsePostIds } from "../generic/forms";
import type { MadaraGeneric } from "../generic/main";
import { MadaraParser } from "../generic/parsers";

export class ManhuausParser extends MadaraParser {
  override async parseMangaDetails(
    $: CheerioAPI,
    mangaId: string,
    source: MadaraGeneric,
  ): Promise<SourceManga> {
    const manga = await super.parseMangaDetails($, mangaId, source);
    const info = manga.mangaInfo;
    info.primaryTitle = $("h1.htitle").text().trim();
    info.thumbnailUrl = encodeURI(await this.getImageSrc($(".hposter img").first(), source));
    info.synopsis = $("#syn").text().trim();
    info.rating = (parseFloat($(".rc-num").text()) || 0) / 5;
    info.status =
      $(".htag--status").text().trim().toLowerCase() === "completed" ? "Completed" : "Ongoing";
    info.secondaryTitles = $(".sir")
      .filter((_, el) => $(el).find(".l").text().trim() === "Alternative")
      .find(".v")
      .text()
      .split(/\s*[/,;]\s*/)
      .filter(Boolean);
    const tags = $(".hchips a")
      .toArray()
      .map((el) => ({ title: $(el).text().trim(), id: this.idCleaner($(el).attr("href") ?? "") }));
    info.tagGroups = [{ title: "genres", id: "genres", tags }];
    if (tags.some((tag) => ["adult", "mature"].includes(tag.title.toLowerCase())))
      info.contentRating = ContentRating.ADULT;
    return manga;
  }

  override parseChapterList(
    $: CheerioAPI,
    sourceManga: SourceManga,
    source: MadaraGeneric,
  ): Chapter[] {
    const data = JSON.parse($("#mk-chapters-data").html() ?? "{}") as {
      items?: { url: string; num: string; name: string; ago: string }[];
    };
    return (data.items ?? []).map((item, index, items) => ({
      sourceManga,
      chapterId: this.idCleaner(item.url),
      langCode: source.language,
      chapNum: parseFloat(item.num) || 0,
      title: item.name,
      publishDate: this.parseDate(item.ago),
      sortingIndex: items.length - index,
      volume: 0,
    }));
  }

  override async parseDiscoverSections(
    $: CheerioAPI,
    section: DiscoverSection,
    source: MadaraGeneric,
  ): Promise<DiscoverSectionItem[]> {
    return Promise.all(
      $("a.acard")
        .toArray()
        .map(async (el) => {
          const card = $(el);
          const slug = this.idCleaner(card.attr("href") ?? "");
          const mangaId = getUsePostIds(source.usePostIds)
            ? (await source.getPostAndSlug(slug)).postId
            : slug;
          const title = card.attr("title") ?? "";
          const imageUrl = encodeURI(await this.getImageSrc(card.find("img").first(), source));
          const subtitle = card.find(".ac-ch").text().trim();
          return section.type === DiscoverSectionType.featured
            ? {
                mangaId,
                title,
                imageUrl,
                supertitle: subtitle,
                type: "featuredCarouselItem" as const,
              }
            : { mangaId, title, imageUrl, subtitle, type: "simpleCarouselItem" as const };
        }),
    );
  }
}
