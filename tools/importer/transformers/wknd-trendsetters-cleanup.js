/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: WKND Trendsetters cleanup.
 * Removes non-authorable site chrome (nav, footer, skip-link).
 * Selectors from captured DOM (migration-work/cleaned.html).
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove any overlay/modal elements that could interfere with block parsing
    // No cookie banners or modals found in captured DOM
  }
  if (hookName === H.after) {
    // Remove non-authorable site chrome
    // .navbar - site navigation bar (captured DOM: <div class="navbar">)
    // footer.footer - site footer (captured DOM: <footer class="footer inverse-footer">)
    // .skip-link - accessibility skip link (captured DOM: <a class="skip-link">)
    // iframe, link, noscript - standard non-authorable elements
    WebImporter.DOMUtils.remove(element, [
      '.navbar',
      'footer.footer',
      '.skip-link',
      'iframe',
      'link',
      'noscript',
    ]);
  }
}
