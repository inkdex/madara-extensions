// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { ContentRating, type ExtensionInfo } from "@paperback/types";

import { basePbConfig, customVersion } from "../generic/config";

export default {
  ...basePbConfig,
  name: "DragonTea",
  description: "Extension that pulls content from dragontea.ink.",
  version: customVersion({ increasePrerelease: 1 }),
  contentRating: ContentRating.MATURE,
} satisfies ExtensionInfo;
