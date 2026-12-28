// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Request } from "@paperback/types";

import { DIRECTORY, DISCOVER_SORT, DOMAIN } from "./models";

export function getDiscoverUrl(sectionId: string, page: number): string {
  const sort = DISCOVER_SORT[sectionId];
  if (typeof sort !== "string") throw new Error(`Unknown discovery section: ${sectionId}`);
  return `${DOMAIN}/${DIRECTORY}/page/${page}/?m_orderby=${sort}`;
}

export async function makeRequest(request: Request): Promise<string> {
  const [response, buffer] = await Application.scheduleRequest(request);
  if (response.status < 200 || response.status >= 300) {
    throw new Error(`Request to ${request.url} failed with status ${response.status}`);
  }
  return Application.arrayBufferToUTF8String(buffer);
}
