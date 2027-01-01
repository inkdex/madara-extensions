// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

import type { Request, Response } from "@paperback/types";

import { DOMAIN, MAX_REDIRECT_RETRIES, REDIRECT_RETRIES_HEADER } from "./models";

// The website randomly redirects requests to a third-party app download page, retrying the original
// request usually returns the actual page
export async function handleRedirect(
  proposedRequest: Request,
  redirectedResponse: Response,
): Promise<Request | undefined> {
  const isFromWebsite = redirectedResponse.url.startsWith(`${DOMAIN}/`);
  const isToWebsite = proposedRequest.url.startsWith(`${DOMAIN}/`);
  if (!isFromWebsite || isToWebsite) return proposedRequest;

  const retries = Number(proposedRequest.headers?.[REDIRECT_RETRIES_HEADER] ?? 0);
  // Cancels the redirect, the interceptor then throws an error for the redirect status
  if (retries >= MAX_REDIRECT_RETRIES) return undefined;

  return {
    ...proposedRequest,
    url: redirectedResponse.url,
    // Redirects turn a POST into a GET, for which the chapters endpoint returns an outdated list
    method: redirectedResponse.url.includes("/ajax/chapters") ? "POST" : proposedRequest.method,
    headers: {
      ...proposedRequest.headers,
      [REDIRECT_RETRIES_HEADER]: String(retries + 1),
    },
  };
}
