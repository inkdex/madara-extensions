// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import { basePbConfig, customVersion } from "../generic/config";

let pbConfig = { ...basePbConfig };

pbConfig.name = "Manhuaus";
pbConfig.description = "Extension that pulls content from manhuaus.club.";
pbConfig.version = customVersion({ increasePrerelease: 1 });

export default pbConfig;
