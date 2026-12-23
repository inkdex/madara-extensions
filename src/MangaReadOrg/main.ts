// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { MangaReadOrgParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://www.mangaread.org";

class MangaReadOrgExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new MangaReadOrgParser(),
      chapterEndpoint: 1,
    });
  }
}

export const MangaReadOrg = new MangaReadOrgExtension();
