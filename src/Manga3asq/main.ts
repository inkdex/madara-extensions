// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { MadaraGeneric } from "../generic/main";
import { Manga3asqParser } from "./parsers";
import pbconfig from "./pbconfig";

const DOMAIN: string = "https://3asq.pro";

class Manga3asqExtension extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
      parser: new Manga3asqParser(),
    });
  }
}

export const Manga3asq = new Manga3asqExtension();
