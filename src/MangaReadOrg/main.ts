// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { closureSelector, type DiscoverSection } from "@paperback/types";

import { MadaraGeneric } from "../generic/main";
import { DOMAIN } from "./models";
import { handleRedirect } from "./network";
import { MangaReadOrgParser } from "./parsers";
import pbconfig from "./pbconfig";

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

  override async initialise(): Promise<void> {
    Application.setRedirectHandler(closureSelector(this, "handleRedirect", handleRedirect));
    await super.initialise();
  }

  override async getDiscoverSections(): Promise<DiscoverSection[]> {
    const sections = await super.getDiscoverSections();
    // The website's trending list is always empty
    return sections.filter((section) => section.id !== "currently_trending");
  }
}

export const MangaReadOrg = new MangaReadOrgExtension();
