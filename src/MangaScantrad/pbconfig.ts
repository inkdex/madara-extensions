// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MangaScantrad";
pbConfig.description = "Extension that pulls content from manga-scantrad.com.";
pbConfig.version = customVersion({ increasePrerelease: 3 });
pbConfig.language = "fr";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
