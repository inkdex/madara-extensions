// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "ToonGod";
pbConfig.description = "Extension that pulls content from toongod.com.";
pbConfig.contentRating = ContentRating.ADULT;

export default pbConfig;
