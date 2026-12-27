// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MadaraDex";
pbConfig.description = "Extension that pulls content from madaradex.org.";
pbConfig.version = customVersion({ increasePrerelease: 1 });
pbConfig.contentRating = ContentRating.ADULT;

export default pbConfig;
