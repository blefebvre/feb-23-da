/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-feature.
 * Base: columns. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: .grid-layout.tablet-1-column.grid-gap-lg
 *   div > img.cover-image.utility-aspect-3x2 (featured image)
 *   div >
 *     .breadcrumbs > a (Home) + a (Case studies)
 *     h2.h2-heading (article title)
 *     div > div.flex-horizontal (author name) + div.flex-horizontal (date + read time)
 *
 * Target: Columns block — 2 columns: image | text content
 */
export default function parse(element, { document }) {
  const cells = [];

  // Col 1: Featured image
  const img = element.querySelector('img.cover-image, img');
  const imgEl = img ? img.cloneNode(true) : document.createElement('span');

  // Col 2: Text content (breadcrumbs + heading + author info)
  const textEl = document.createElement('div');

  // Breadcrumbs
  const breadcrumbs = element.querySelector('.breadcrumbs');
  if (breadcrumbs) {
    const breadcrumbP = document.createElement('p');
    const links = breadcrumbs.querySelectorAll('a');
    links.forEach((link, i) => {
      if (i > 0) {
        breadcrumbP.appendChild(document.createTextNode(' > '));
      }
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.textContent.trim();
      breadcrumbP.appendChild(a);
    });
    textEl.appendChild(breadcrumbP);
  }

  // Heading
  const heading = element.querySelector('h2, h3');
  if (heading) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    textEl.appendChild(h);
  }

  // Author info
  const authorName = element.querySelector('.utility-text-black, .flex-horizontal span:nth-child(2)');
  if (authorName) {
    const authorP = document.createElement('p');
    authorP.textContent = `By ${authorName.textContent.trim()}`;
    textEl.appendChild(authorP);
  }

  // Date and read time
  const dateSpans = element.querySelectorAll('.utility-text-secondary');
  const dateTexts = [];
  dateSpans.forEach((span) => {
    const text = span.textContent.trim();
    if (text && text !== 'By' && text !== '•') {
      dateTexts.push(text);
    }
  });
  if (dateTexts.length > 0) {
    const dateP = document.createElement('p');
    dateP.textContent = dateTexts.join(' · ');
    textEl.appendChild(dateP);
  }

  cells.push([imgEl, textEl]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-feature', cells });
  element.replaceWith(block);
}
