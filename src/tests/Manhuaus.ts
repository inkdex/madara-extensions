// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating, type TestLogger } from "@paperback/types";
import { expect } from "chai";
import * as cheerio from "cheerio";

import { Manhuaus } from "../Manhuaus/main.js";
import sourceInfo from "../Manhuaus/pbconfig.js";
import { TestSuite, registerDefaultTests } from "./suite.js";

export async function runTests(logger: TestLogger) {
  const suite = new TestSuite("Manhuaus tests", logger);
  registerDefaultTests(suite, Manhuaus, sourceInfo);

  suite.test("parses Manhuaus details", async () => {
    const $ = cheerio.load(`
      <h1 class="htitle">Example</h1>
      <div class="rc-num">4</div>
      <div class="hchips"><a href="/genre/mature/">Mature</a></div>
    `);
    const source = Object.assign(Object.create(Manhuaus), { getDirectoryPath: async () => "manga" });
    const manga = await Manhuaus.parser.parseMangaDetails($, "123", source);
    expect(manga.mangaInfo).to.include({
      primaryTitle: "Example",
      rating: 0.8,
      contentRating: ContentRating.ADULT,
    });
  });

  suite.test("parses embedded chapter data", async () => {
    const $ = cheerio.load(
      `<script id="mk-chapters-data" type="application/json">{"items":[{"url":"https://manhuaus.club/manga/example/chapter-12/","num":"12","name":"Chapter 12","ago":"December 5, 2026"}]}</script>`,
    );
    const chapters = Manhuaus.parser.parseChapterList($, { mangaId: "3689" } as never, Manhuaus);
    expect(chapters).to.have.length(1);
    expect(chapters[0].chapterId).to.equal("chapter-12");
    expect(chapters[0].chapNum).to.equal(12);
  });

  await suite.run();
}
