// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "ArthurScan";
pbConfig.description = "Extension that pulls content from arthurscan.xyz.";
pbConfig.version = customVersion({ increasePrerelease: 2 });
pbConfig.language = "pt";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
