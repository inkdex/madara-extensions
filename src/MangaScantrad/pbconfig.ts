/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyright © 2026 Inkdex */

import { ContentRating } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MangaScantrad";
pbConfig.description = "Extension that pulls content from manga-scantrad.com.";
pbConfig.version = customVersion({ increasePrerelease: 3 });
pbConfig.language = "fr";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
