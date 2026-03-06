/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner.
 * Base: hero. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: section.inverse-section .utility-position-relative
 *   img.cover-image.utility-overlay (background image)
 *   .card-body >
 *     h2.h1-heading (heading)
 *     p.subheading (description)
 *     .button-group > a.button.inverse-button (CTA)
 *
 * Target: Hero block — rows: background image | heading + text + CTA
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: Background image
  const bgImg = element.querySelector('img.cover-image, img.utility-overlay, img');
  if (bgImg) {
    const imgEl = bgImg.cloneNode(true);
    cells.push([imgEl]);
  }

  // Row 2: Text content (heading + subheading + CTA)
  const contentEl = document.createElement('div');

  const cardBody = element.querySelector('.card-body, .utility-text-on-overlay');
  const contentSource = cardBody || element;

  // Heading
  const heading = contentSource.querySelector('h1, h2, .h1-heading');
  if (heading) {
    const h = document.createElement('h2');
    h.textContent = heading.textContent.trim();
    contentEl.appendChild(h);
  }

  // Subheading / description
  const subheading = contentSource.querySelector('p.subheading, p.paragraph-lg, p');
  if (subheading) {
    const p = document.createElement('p');
    p.textContent = subheading.textContent.trim();
    contentEl.appendChild(p);
  }

  // CTA button(s)
  const buttons = contentSource.querySelectorAll('.button-group a, a.button');
  buttons.forEach((btn) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = btn.href;
    a.textContent = btn.textContent.trim();
    p.appendChild(a);
    contentEl.appendChild(p);
  });

  cells.push([contentEl]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
