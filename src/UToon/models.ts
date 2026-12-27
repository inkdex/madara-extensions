// SPDX-FileCopyrightText: 2026 The Inkdex maintainers
//
// SPDX-License-Identifier: AGPL-3.0-or-later

export const BOOK_TYPES = ["MangaToon", "Manwha", "Manhwa", "Manhua", "Manga"] as const;
export type BookType = (typeof BOOK_TYPES)[number];

export interface ParsedSynopsis {
  bookTypes: BookType[];
  alternativeNames: string[];
  synopsis: string;
}
