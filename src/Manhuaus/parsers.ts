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
    const secondaryTitles = $(".sir")
      .filter((_, el) => $(el).find(".l").text().trim() === "Alternative")
      .find(".v")
      .text()
      .split(/\s*[/,;]\s*/)
      .filter(Boolean);
    const tags = $(".hchips a")
      .toArray()
      .map((el) => ({ title: $(el).text().trim(), id: this.idCleaner($(el).attr("href") ?? "") }));
    return {
      mangaId,
      mangaInfo: {
        shareUrl: `${source.domain}/${await source.getDirectoryPath()}/${mangaId}`,
        primaryTitle: $("h1.htitle").text().trim(),
        thumbnailUrl: encodeURI(await this.getImageSrc($(".hposter img").first(), source)),
        synopsis: $("#syn").text().trim(),
        rating: (parseFloat($(".rc-num").text()) || 0) / 5,
        status:
          $(".htag--status").text().trim().toLowerCase() === "completed" ? "Completed" : "Ongoing",
        secondaryTitles,
        author: Application.decodeHTMLEntities(
          $("div.author-content").first().text().replace("\\n", "").trim(),
        ).replace("Updating", ""),
        artist: Application.decodeHTMLEntities(
          $("div.artist-content").first().text().replace("\\n", "").trim(),
        ).replace("Updating", ""),
        tagGroups: [{ title: "genres", id: "genres", tags }],
        contentRating:
          tags.some((tag) => ["adult", "mature"].includes(tag.title.toLowerCase())) ||
          $("span.manga-title-badges.custom.adult").length > 0 ||
          $("div.genres-content a").toArray().some((el) =>
            ["adult", "mature"].includes($(el).text().toLowerCase()),
          )
            ? ContentRating.ADULT
            : source.defaultContentRating,
      },
    };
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
