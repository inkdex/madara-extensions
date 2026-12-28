// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { AllPornComicParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://allporncomic.com";

class AllPornComicExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new AllPornComicParser(),
      searchMangaSelector: ".mdr-sr-card",
      searchRatingSelector: ".mdr-sr-rate",
    });
  }
}

export const AllPornComic = new AllPornComicExtension();
