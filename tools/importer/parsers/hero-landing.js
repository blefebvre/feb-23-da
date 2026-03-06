/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-landing.
 * Base: hero. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: header.secondary-section .grid-layout.grid-gap-xxl
 *   div >
 *     h1.h1-heading (main heading)
 *     p.subheading (subtitle)
 *     .button-group > a.button (See case) + a.button.secondary-button (All stories)
 *   div.grid-layout.grid-gap-xs >
 *     img (3 images in a grid)
 *
 * Target: Hero block — rows: hero image(s) | heading + text + CTA buttons
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: Hero images
  const imageGrid = element.querySelector('.grid-layout.grid-gap-xs, .grid-layout:not(.grid-gap-xxl)');
  const images = imageGrid ? imageGrid.querySelectorAll('img') : element.querySelectorAll('img');
  if (images.length > 0) {
    const imageContainer = document.createElement('div');
    images.forEach((img) => {
      const p = document.createElement('p');
      p.appendChild(img.cloneNode(true));
      imageContainer.appendChild(p);
    });
    cells.push([imageContainer]);
  }

  // Row 2: Heading + subheading + CTA buttons
  const contentEl = document.createElement('div');

  // Heading
  const heading = element.querySelector('h1, h2');
  if (heading) {
    const h = document.createElement('h1');
    h.textContent = heading.textContent.trim();
    contentEl.appendChild(h);
  }

  // Subheading
  const subheading = element.querySelector('p.subheading, p.paragraph-lg');
  if (subheading) {
    const p = document.createElement('p');
    p.textContent = subheading.textContent.trim();
    contentEl.appendChild(p);
  }

  // CTA buttons
  const buttons = element.querySelectorAll('.button-group a, a.button');
  buttons.forEach((btn) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = btn.href;
    a.textContent = btn.textContent.trim();
    p.appendChild(a);
    contentEl.appendChild(p);
  });

  cells.push([contentEl]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-landing', cells });
  element.replaceWith(block);
}
