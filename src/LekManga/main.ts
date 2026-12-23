// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { LekMangaParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://mangalik.net";

class LekMangaExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new LekMangaParser(),
      bypassPage: `${DOMAIN}/?s=&post_type=wp-manga`,
    });
  }
}

export const LekManga = new LekMangaExtension();
