/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TabId = 'archive' | 'collections' | 'editorial' | 'manifesto';

export interface ArchiveEntry {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  year: string;
  materials: string[];
  specs: {
    photographer: string;
    location: string;
    model: string;
  };
}

export interface CollectionItem {
  id: string;
  category: string;
  title: string;
  image: string;
  description: string;
  numberCode: string;
  linkText: string;
  hasOverlayBorder?: boolean;
}

export interface RawFeedPhoto {
  id: string;
  url: string;
  title: string;
  timestamp: string;
  author: string;
  isUserAdded?: boolean;
}

export interface ManifestoQuote {
  id: string;
  text: string;
  author: string;
  year: string;
}
