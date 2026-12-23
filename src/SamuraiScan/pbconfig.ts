// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "SamuraiScan";
pbConfig.description = "Extension that pulls content from samurai.j5z.xyz.";
pbConfig.language = "es";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
