/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq.
 * Base: accordion. Source: https://www.wknd-trendsetters.site/
 * Generated: 2026-03-05
 *
 * Source DOM: .faq-list > details.faq-item
 *   summary.faq-question > span (question text) + img (icon, skip)
 *   .faq-answer > p (answer text)
 *
 * Target: Accordion block — 2 columns per row: question | answer
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('details.faq-item, details');
  const cells = [];

  items.forEach((item) => {
    // Extract question text from summary > span (excludes the plus icon)
    const summary = item.querySelector('summary');
    const questionSpan = summary ? summary.querySelector('span') : null;
    const questionText = questionSpan
      ? questionSpan.textContent.trim()
      : (summary ? summary.textContent.trim() : '');

    const questionEl = document.createElement('p');
    questionEl.textContent = questionText;

    // Extract answer content from .faq-answer
    const answer = item.querySelector('.faq-answer');
    const answerEl = document.createElement('div');
    if (answer) {
      answerEl.innerHTML = answer.innerHTML;
    }

    cells.push([questionEl, answerEl]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
