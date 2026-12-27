// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "ManhwaRaw";
pbConfig.description = "Extension that pulls content from manhwa-raw.com.";
pbConfig.language = "ko";
pbConfig.contentRating = ContentRating.ADULT;
pbConfig.version = customVersion({ increasePrerelease: 1 });

export default pbConfig;
