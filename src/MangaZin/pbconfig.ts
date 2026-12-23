// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MangaZin";
pbConfig.description = "Extension that pulls content from mangazin.org.";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
