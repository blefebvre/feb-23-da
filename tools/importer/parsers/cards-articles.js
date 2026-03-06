/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-articles.
 * Base: cards. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: .grid-layout.desktop-4-column.grid-gap-md > a.article-card
 *   .article-card-image > img (card image)
 *   .article-card-body >
 *     .article-card-meta > span.tag (category) + span (date)
 *     h3.h4-heading (title)
 *   <a> href (link to blog post)
 *
 * Target: Cards block — 2 columns per row: image | heading + description + link
 */
export default function parse(element, { document }) {
  const cards = element.querySelectorAll('a.article-card, .article-card');
  const cells = [];

  cards.forEach((card) => {
    // Col 1: Image
    const img = card.querySelector('.article-card-image img, img');
    const imgEl = img ? img.cloneNode(true) : document.createElement('span');

    // Col 2: Text content
    const textEl = document.createElement('div');

    // Category tag
    const tag = card.querySelector('.tag, .article-card-meta span:first-child');
    if (tag) {
      const tagP = document.createElement('p');
      tagP.textContent = tag.textContent.trim();
      textEl.appendChild(tagP);
    }

    // Date
    const dateMeta = card.querySelector('.article-card-meta .paragraph-sm, .article-card-meta span:last-child');
    if (dateMeta) {
      const dateP = document.createElement('p');
      dateP.textContent = dateMeta.textContent.trim();
      textEl.appendChild(dateP);
    }

    // Heading (title)
    const heading = card.querySelector('h3, h4, .h4-heading');
    if (heading) {
      const h = document.createElement('h3');
      h.textContent = heading.textContent.trim();
      textEl.appendChild(h);
    }

    // Link (article URL from the card anchor)
    const href = card.tagName === 'A' ? card.href : card.querySelector('a')?.href;
    if (href) {
      const linkP = document.createElement('p');
      const link = document.createElement('a');
      link.href = href;
      link.textContent = 'Read more';
      linkP.appendChild(link);
      textEl.appendChild(linkP);
    }

    cells.push([imgEl, textEl]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-articles', cells });
  element.replaceWith(block);
}
