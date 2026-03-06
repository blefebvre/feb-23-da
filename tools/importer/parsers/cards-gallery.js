/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-gallery.
 * Base: cards. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: .grid-layout.desktop-4-column.grid-gap-sm
 *   > .utility-aspect-1x1 > img.cover-image (8 square images)
 *
 * Target: Cards block — 2 columns per row: image | description
 * Gallery images have alt text but no body text in the original design.
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('.utility-aspect-1x1, :scope > div');
  const cells = [];

  items.forEach((item) => {
    const img = item.querySelector('img');
    if (!img) return;

    // Col 1: Image
    const imgEl = img.cloneNode(true);

    // Col 2: Alt text as description (preserves image context for authors)
    const textEl = document.createElement('p');
    textEl.textContent = img.alt || '';

    cells.push([imgEl, textEl]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-gallery', cells });
  element.replaceWith(block);
}
