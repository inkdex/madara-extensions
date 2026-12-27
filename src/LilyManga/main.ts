// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://lilymanga.net";

class LilyMangaExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: false,
      chapterEndpoint: 1,
      directoryPath: "gl",
      searchMangaSelector: "div.page-item-detail",
    });
  }
}

export const LilyManga = new LilyMangaExtension();
