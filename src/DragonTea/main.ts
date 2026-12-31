// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Cookie, Request } from "@paperback/types";

import { MadaraGeneric } from "../generic/main";
import { DOMAIN } from "./models";
import pbconfig from "./pbconfig";

class DragonTea extends MadaraGeneric {
  constructor() {
    super({
      domain: DOMAIN,
      name: pbconfig.name,
      contentRating: pbconfig.contentRating,
      language: pbconfig.language,
      usePostIds: true,
    });
  }

  async cloudflareBypassCompleted(_request: Request, cookies: Cookie[]): Promise<void> {
    await this.saveCloudflareBypassCookies(cookies);
  }
}

const extension = new DragonTea();
export { extension as DragonTea };
