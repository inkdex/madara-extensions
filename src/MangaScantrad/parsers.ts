/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyright © 2026 Inkdex */

import type { Cheerio } from "cheerio";
import { Element } from "domhandler";

import { MadaraGeneric } from "../generic/main";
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
