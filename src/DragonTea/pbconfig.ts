// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating } from "@paperback/types";

import { basePbConfig } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "DragonTea";
pbConfig.description = "Extension that pulls content from dragontea.ink.";
pbConfig.contentRating = ContentRating.MATURE;

export default pbConfig;
