// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

const pbConfig = { ...basePbConfig, version: customVersion({ increasePrerelease: 2 }) };

pbConfig.name = "AllPornComic";
pbConfig.description = "Extension that pulls content from allporncomic.com.";
pbConfig.contentRating = ContentRating.ADULT;

export default pbConfig;
