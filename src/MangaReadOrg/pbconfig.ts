// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = basePbConfig;

pbConfig.name = "MangaReadOrg";
pbConfig.description = "Extension that pulls content from mangaread.org.";
pbConfig.version = customVersion({ increasePrerelease: 3 });

export default pbConfig;
