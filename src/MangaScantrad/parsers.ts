// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Cheerio } from "cheerio";
import type { Element } from "domhandler";

import type { MadaraGeneric } from "../generic/main";
import { MadaraParser } from "../generic/parsers";

export class MangaScantradParser extends MadaraParser {
  override async getImageSrc(
    imageObj: Cheerio<Element> | undefined,
    source: MadaraGeneric,
  ): Promise<string> {
    const mstReaderSrc = imageObj?.attr("data-mst-reader-src");
    if (mstReaderSrc) {
      imageObj?.attr("data-src", mstReaderSrc);
    }
    return super.getImageSrc(imageObj, source);
  }
}
