// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { URL, type SearchQuery, type SortingOption } from "@paperback/types";

import { MadaraGeneric } from "../generic/main";
import type { MadaraSearchMetadata } from "../generic/models";
import { DOMAIN, SEARCH_ID, type PageMetadata } from "./models";
import { makeRequest } from "./network";
import { AllPornComicParser, parseGenres } from "./parsers";
import pbconfig from "./pbconfig";

class AllPornComicExtension extends MadaraGeneric {
  declare parser: AllPornComicParser;

  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new AllPornComicParser(),
      searchMangaSelector: ".mdr-sr-card",
    });
  }

  override async fetchGenres() {
    const body = await makeRequest({
      url: `${DOMAIN}/wp-json/madara-child/v1/search-terms?id=${SEARCH_ID}&tax=wp-manga-genre`,
      method: "GET",
    });
    return parseGenres(body);
  }

  override async getSearchResults(
    query: SearchQuery<MadaraSearchMetadata>,
    metadata: PageMetadata | undefined,
    sortingOption?: SortingOption,
  ) {
    const page = metadata?.page ?? 1;
    const url = new URL(DOMAIN)
      .addPathComponent(`page/${page}/`)
      .setQueryItem("s", this.sanitizeQuery(query.title ?? ""))
      .setQueryItem("post_type", "wp-manga");

    const genres = Object.keys(query.metadata?.genres ?? {});
    if (genres.length) {
      url
        .setQueryItem("asp_active", "1")
        .setQueryItem("p_asid", SEARCH_ID)
        .setQueryItem("p_asp_data", "1");
      genres.forEach((id, i) => url.setQueryItem(`termset[wp-manga-genre][${i}]`, id));
    }
    if (sortingOption && sortingOption.id !== "relevance") {
      url.setQueryItem("m_orderby", sortingOption.id);
    }

    const body = await makeRequest({ url: url.toString(), method: "GET" });
    const { items, hasNextPage } = await this.parser.parseSearchPage(body, this);
    return { items, metadata: hasNextPage ? { page: page + 1 } : undefined };
  }
}

export const AllPornComic = new AllPornComicExtension();
