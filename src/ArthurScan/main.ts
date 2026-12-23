// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { ArthurScanParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://arthurscan.xyz";

class ArthurScanExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      chapterEndpoint: 1,
      searchMangaSelector: "div.manga__item",
      parser: new ArthurScanParser(),
    });
  }
}

export const ArthurScan = new ArthurScanExtension();
