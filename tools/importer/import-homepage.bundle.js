var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-landing.js
  function parse(element, { document }) {
    const cells = [];
    const imageGrid = element.querySelector(".grid-layout.grid-gap-xs, .grid-layout:not(.grid-gap-xxl)");
    const images = imageGrid ? imageGrid.querySelectorAll("img") : element.querySelectorAll("img");
    if (images.length > 0) {
      const imageContainer = document.createElement("div");
      images.forEach((img) => {
        const p = document.createElement("p");
        p.appendChild(img.cloneNode(true));
        imageContainer.appendChild(p);
      });
      cells.push([imageContainer]);
    }
    const contentEl = document.createElement("div");
    const heading = element.querySelector("h1, h2");
    if (heading) {
      const h = document.createElement("h1");
      h.textContent = heading.textContent.trim();
      contentEl.appendChild(h);
    }
    const subheading = element.querySelector("p.subheading, p.paragraph-lg");
    if (subheading) {
      const p = document.createElement("p");
      p.textContent = subheading.textContent.trim();
      contentEl.appendChild(p);
    }
    const buttons = element.querySelectorAll(".button-group a, a.button");
    buttons.forEach((btn) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = btn.href;
      a.textContent = btn.textContent.trim();
      p.appendChild(a);
      contentEl.appendChild(p);
    });
    cells.push([contentEl]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-landing", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse2(element, { document }) {
    const cells = [];
    const img = element.querySelector("img.cover-image, img");
    const imgEl = img ? img.cloneNode(true) : document.createElement("span");
    const textEl = document.createElement("div");
    const breadcrumbs = element.querySelector(".breadcrumbs");
    if (breadcrumbs) {
      const breadcrumbP = document.createElement("p");
      const links = breadcrumbs.querySelectorAll("a");
      links.forEach((link, i) => {
        if (i > 0) {
          breadcrumbP.appendChild(document.createTextNode(" > "));
        }
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.textContent.trim();
        breadcrumbP.appendChild(a);
      });
      textEl.appendChild(breadcrumbP);
    }
    const heading = element.querySelector("h2, h3");
    if (heading) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.trim();
      textEl.appendChild(h);
    }
    const authorName = element.querySelector(".utility-text-black, .flex-horizontal span:nth-child(2)");
    if (authorName) {
      const authorP = document.createElement("p");
      authorP.textContent = `By ${authorName.textContent.trim()}`;
      textEl.appendChild(authorP);
    }
    const dateSpans = element.querySelectorAll(".utility-text-secondary");
    const dateTexts = [];
    dateSpans.forEach((span) => {
      const text = span.textContent.trim();
      if (text && text !== "By" && text !== "\u2022") {
        dateTexts.push(text);
      }
    });
    if (dateTexts.length > 0) {
      const dateP = document.createElement("p");
      dateP.textContent = dateTexts.join(" \xB7 ");
      textEl.appendChild(dateP);
    }
    cells.push([imgEl, textEl]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-gallery.js
  function parse3(element, { document }) {
    const items = element.querySelectorAll(".utility-aspect-1x1, :scope > div");
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector("img");
      if (!img) return;
      const imgEl = img.cloneNode(true);
      const textEl = document.createElement("p");
      textEl.textContent = img.alt || "";
      cells.push([imgEl, textEl]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-gallery", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-testimonial.js
  function parse4(element, { document }) {
    const tabPanes = element.querySelectorAll(".tab-pane");
    const tabButtons = element.querySelectorAll('.tab-menu-link, button[id^="tab-"]');
    const cells = [];
    tabPanes.forEach((pane, i) => {
      const button = tabButtons[i];
      let labelText = "";
      if (button) {
        const nameEl = button.querySelector("strong");
        labelText = nameEl ? nameEl.textContent.trim() : button.textContent.trim();
      }
      const labelEl = document.createElement("p");
      labelEl.textContent = labelText;
      const contentEl = document.createElement("div");
      const img = pane.querySelector("img");
      if (img) {
        const imgClone = img.cloneNode(true);
        const p = document.createElement("p");
        p.appendChild(imgClone);
        contentEl.appendChild(p);
      }
      const nameStrong = pane.querySelector(".paragraph-xl strong, .grid-layout strong");
      if (nameStrong) {
        const nameP = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = nameStrong.textContent.trim();
        nameP.appendChild(strong);
        contentEl.appendChild(nameP);
      }
      const nameParent = nameStrong ? nameStrong.closest("div") : null;
      const titleDiv = nameParent ? nameParent.parentElement : null;
      if (titleDiv) {
        const roleEl = titleDiv.querySelector("div:not(.paragraph-xl):not(:has(strong))");
        if (roleEl) {
          const roleP = document.createElement("p");
          roleP.textContent = roleEl.textContent.trim();
          contentEl.appendChild(roleP);
        }
      }
      const quote = pane.querySelector("p.paragraph-xl, p");
      if (quote && !quote.querySelector("strong")) {
        const quoteP = document.createElement("p");
        quoteP.textContent = quote.textContent.trim();
        contentEl.appendChild(quoteP);
      }
      cells.push([labelEl, contentEl]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-testimonial", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-articles.js
  function parse5(element, { document }) {
    const cards = element.querySelectorAll("a.article-card, .article-card");
    const cells = [];
    cards.forEach((card) => {
      var _a;
      const img = card.querySelector(".article-card-image img, img");
      const imgEl = img ? img.cloneNode(true) : document.createElement("span");
      const textEl = document.createElement("div");
      const tag = card.querySelector(".tag, .article-card-meta span:first-child");
      if (tag) {
        const tagP = document.createElement("p");
        tagP.textContent = tag.textContent.trim();
        textEl.appendChild(tagP);
      }
      const dateMeta = card.querySelector(".article-card-meta .paragraph-sm, .article-card-meta span:last-child");
      if (dateMeta) {
        const dateP = document.createElement("p");
        dateP.textContent = dateMeta.textContent.trim();
        textEl.appendChild(dateP);
      }
      const heading = card.querySelector("h3, h4, .h4-heading");
      if (heading) {
        const h = document.createElement("h3");
        h.textContent = heading.textContent.trim();
        textEl.appendChild(h);
      }
      const href = card.tagName === "A" ? card.href : (_a = card.querySelector("a")) == null ? void 0 : _a.href;
      if (href) {
        const linkP = document.createElement("p");
        const link = document.createElement("a");
        link.href = href;
        link.textContent = "Read more";
        linkP.appendChild(link);
        textEl.appendChild(linkP);
      }
      cells.push([imgEl, textEl]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-articles", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const items = element.querySelectorAll("details.faq-item, details");
    const cells = [];
    items.forEach((item) => {
      const summary = item.querySelector("summary");
      const questionSpan = summary ? summary.querySelector("span") : null;
      const questionText = questionSpan ? questionSpan.textContent.trim() : summary ? summary.textContent.trim() : "";
      const questionEl = document.createElement("p");
      questionEl.textContent = questionText;
      const answer = item.querySelector(".faq-answer");
      const answerEl = document.createElement("div");
      if (answer) {
        answerEl.innerHTML = answer.innerHTML;
      }
      cells.push([questionEl, answerEl]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    const cells = [];
    const bgImg = element.querySelector("img.cover-image, img.utility-overlay, img");
    if (bgImg) {
      const imgEl = bgImg.cloneNode(true);
      cells.push([imgEl]);
    }
    const contentEl = document.createElement("div");
    const cardBody = element.querySelector(".card-body, .utility-text-on-overlay");
    const contentSource = cardBody || element;
    const heading = contentSource.querySelector("h1, h2, .h1-heading");
    if (heading) {
      const h = document.createElement("h2");
      h.textContent = heading.textContent.trim();
      contentEl.appendChild(h);
    }
    const subheading = contentSource.querySelector("p.subheading, p.paragraph-lg, p");
    if (subheading) {
      const p = document.createElement("p");
      p.textContent = subheading.textContent.trim();
      contentEl.appendChild(p);
    }
    const buttons = contentSource.querySelectorAll(".button-group a, a.button");
    buttons.forEach((btn) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.href = btn.href;
      a.textContent = btn.textContent.trim();
      p.appendChild(a);
      contentEl.appendChild(p);
    });
    cells.push([contentEl]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/wknd-trendsetters-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, [
        ".navbar",
        "footer.footer",
        ".skip-link",
        "iframe",
        "link",
        "noscript"
      ]);
    }
  }

  // tools/importer/transformers/wknd-trendsetters-sections.js
  var H2 = { before: "beforeTransform", after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const { document } = payload;
      const template = payload.template;
      if (!template || !template.sections || template.sections.length < 2) return;
      const sections = template.sections;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const selector = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selector) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) continue;
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (sectionEl.nextSibling) {
            sectionEl.parentNode.insertBefore(sectionMetadata, sectionEl.nextSibling);
          } else {
            sectionEl.parentNode.appendChild(sectionMetadata);
          }
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.parentNode.insertBefore(hr, sectionEl);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-landing": parse,
    "columns-feature": parse2,
    "cards-gallery": parse3,
    "tabs-testimonial": parse4,
    "cards-articles": parse5,
    "accordion-faq": parse6,
    "hero-banner": parse7
  };
  var transformers = [
    transform,
    transform2
  ];
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "Homepage template for WKND Trendsetters site",
    urls: [
      "https://www.wknd-trendsetters.site/"
    ],
    blocks: [
      {
        name: "hero-landing",
        instances: ["header.secondary-section .grid-layout.grid-gap-xxl"]
      },
      {
        name: "columns-feature",
        instances: ["main > section:first-of-type .grid-layout.grid-gap-lg"]
      },
      {
        name: "cards-gallery",
        instances: [".grid-layout.desktop-4-column.grid-gap-sm"]
      },
      {
        name: "tabs-testimonial",
        instances: [".tabs-wrapper"]
      },
      {
        name: "cards-articles",
        instances: [".grid-layout.desktop-4-column.grid-gap-md"]
      },
      {
        name: "accordion-faq",
        instances: [".faq-list"]
      },
      {
        name: "hero-banner",
        instances: ["section.inverse-section .utility-position-relative"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: "header.section.secondary-section",
        style: "secondary",
        blocks: ["hero-landing"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Featured Article",
        selector: "main > :nth-child(2)",
        style: null,
        blocks: ["columns-feature"],
        defaultContent: []
      },
      {
        id: "section-3",
        name: "Image Gallery",
        selector: "main > :nth-child(3)",
        style: "secondary",
        blocks: ["cards-gallery"],
        defaultContent: [".utility-text-align-center"]
      },
      {
        id: "section-4",
        name: "Testimonials",
        selector: "main > :nth-child(4)",
        style: null,
        blocks: ["tabs-testimonial"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Latest Articles",
        selector: "main > :nth-child(5)",
        style: "secondary",
        blocks: ["cards-articles"],
        defaultContent: [".utility-text-align-center"]
      },
      {
        id: "section-6",
        name: "FAQ",
        selector: "main > :nth-child(6)",
        style: null,
        blocks: ["accordion-faq"],
        defaultContent: [".grid-layout.grid-gap-xxl > div:first-child"]
      },
      {
        id: "section-7",
        name: "CTA Banner",
        selector: "section.section.inverse-section",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      }
    ]
  };
  function findBlocksOnPage(document, template) {
    const pageBlocks = [];
    template.blocks.forEach((blockDef) => {
      blockDef.instances.forEach((selector) => {
        const elements = document.querySelectorAll(selector);
        if (elements.length === 0) {
          console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
        }
        elements.forEach((element) => {
          pageBlocks.push({
            name: blockDef.name,
            selector,
            element
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, html, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
      const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);
      pageBlocks.forEach((block) => {
        const parser = parsers[block.name];
        if (parser) {
          try {
            parser(block.element, { document, url, params });
          } catch (e) {
            console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
          }
        } else {
          console.warn(`No parser found for block: ${block.name}`);
        }
      });
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
