/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-testimonial.
 * Base: tabs. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: .tabs-wrapper
 *   .tabs-content > .tab-pane (4 panels: image + name + title + quote)
 *   .tab-menu > button.tab-menu-link (4 buttons: avatar + name + title)
 *
 * Target: Tabs block — 2 columns per row: tab-label | tab-content
 */
export default function parse(element, { document }) {
  const tabPanes = element.querySelectorAll('.tab-pane');
  const tabButtons = element.querySelectorAll('.tab-menu-link, button[id^="tab-"]');
  const cells = [];

  tabPanes.forEach((pane, i) => {
    // Tab label: person's name from tab button
    const button = tabButtons[i];
    let labelText = '';
    if (button) {
      const nameEl = button.querySelector('strong');
      labelText = nameEl ? nameEl.textContent.trim() : button.textContent.trim();
    }
    const labelEl = document.createElement('p');
    labelEl.textContent = labelText;

    // Tab content: image + name + title + quote from pane
    const contentEl = document.createElement('div');

    // Image
    const img = pane.querySelector('img');
    if (img) {
      const imgClone = img.cloneNode(true);
      const p = document.createElement('p');
      p.appendChild(imgClone);
      contentEl.appendChild(p);
    }

    // Name (bold)
    const nameStrong = pane.querySelector('.paragraph-xl strong, .grid-layout strong');
    if (nameStrong) {
      const nameP = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = nameStrong.textContent.trim();
      nameP.appendChild(strong);
      contentEl.appendChild(nameP);
    }

    // Title/role (text after name)
    const nameParent = nameStrong ? nameStrong.closest('div') : null;
    const titleDiv = nameParent ? nameParent.parentElement : null;
    if (titleDiv) {
      const roleEl = titleDiv.querySelector('div:not(.paragraph-xl):not(:has(strong))');
      if (roleEl) {
        const roleP = document.createElement('p');
        roleP.textContent = roleEl.textContent.trim();
        contentEl.appendChild(roleP);
      }
    }

    // Quote
    const quote = pane.querySelector('p.paragraph-xl, p');
    if (quote && !quote.querySelector('strong')) {
      const quoteP = document.createElement('p');
      quoteP.textContent = quote.textContent.trim();
      contentEl.appendChild(quoteP);
    }

    cells.push([labelEl, contentEl]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-testimonial', cells });
  element.replaceWith(block);
}
