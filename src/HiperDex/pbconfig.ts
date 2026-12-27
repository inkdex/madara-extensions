// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "HiperDex";
pbConfig.description = "Extension that pulls content from hiperdex.com.";
pbConfig.version = customVersion({ increasePrerelease: 1 });
pbConfig.contentRating = ContentRating.ADULT;

export default pbConfig;
