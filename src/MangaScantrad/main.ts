// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { MangaScantradParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://manga-scantrad.com";

class MangaScantradExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      chapterEndpoint: 1,
      parser: new MangaScantradParser(),
    });
  }
}

export const MangaScantrad = new MangaScantradExtension();
