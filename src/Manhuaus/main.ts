// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { ManhuausParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://manhuaus.club";

class ManhuausExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new ManhuausParser(),
      chapterDetailsSelector:
        "li.blocks-gallery-item > figure > img, div.page-break > img, div#chapter-video-frame > p > img, div.text-left > figure.wp-block-gallery > figure.wp-block-image > img, div.text-left > p > img",
    });
  }
}

export const Manhuaus = new ManhuausExtension();
