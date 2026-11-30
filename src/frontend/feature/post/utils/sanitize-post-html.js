import sanitizeHtml from "sanitize-html";

import {
  isHostingerMediaUrl,
  toCanonicalHostingerMediaUrl,
} from "@/shared/hostinger-media-url";

const SAFE_STYLE_VALUE =
  /^(?!.*(?:url\s*\(|expression\s*\(|position|behavior)).+$/i;

const STYLE_PROPERTIES = [
  "background-color",
  "border",
  "border-bottom",
  "border-collapse",
  "border-color",
  "border-left",
  "border-right",
  "border-spacing",
  "border-style",
  "border-top",
  "border-width",
  "color",
  "display",
  "float",
  "font-family",
  "font-size",
  "font-style",
  "font-weight",
  "height",
  "line-height",
  "list-style-type",
  "margin",
  "margin-bottom",
  "margin-left",
  "margin-right",
  "margin-top",
  "max-height",
  "max-width",
  "padding",
  "padding-bottom",
  "padding-left",
  "padding-right",
  "padding-top",
  "text-align",
  "text-decoration",
  "vertical-align",
  "white-space",
  "width",
];

const ALLOWED_IFRAME_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
]);

function isAllowedIframeUrl(value) {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" && ALLOWED_IFRAME_HOSTS.has(url.hostname)
    );
  } catch {
    return false;
  }
}

function keepSupportedInlineImage(_tagName, attribs) {
  const src = attribs.src;

  // No data: URIs in published HTML — paste must upload to the media library.
  if (typeof src !== "string" || !src || /^data:/i.test(src)) {
    delete attribs.src;
    return { tagName: "img", attribs };
  }

  // Only Hostinger media library URLs (ADR 0003 + no external hotlinks)
  if (!isHostingerMediaUrl(src)) {
    delete attribs.src;
    return { tagName: "img", attribs };
  }

  attribs.src = toCanonicalHostingerMediaUrl(src) || src;
  return { tagName: "img", attribs };
}

function secureExternalLinks(tagName, attribs) {
  if (attribs.target?.toLowerCase() === "_blank") {
    attribs.rel = "noopener noreferrer";
  }

  return { tagName, attribs };
}

/** TinyMCE / paste often inlines list-style:none, which hides bullets on the public site. */
function stripListStyleNone(attribs) {
  if (!attribs.style) return attribs;

  let style = attribs.style
    .replace(/\s*list-style(?:-type)?\s*:\s*none\s*;?/gi, "")
    .replace(/;\s*;/g, ";")
    .trim()
    .replace(/^;|;$/g, "");

  const next = { ...attribs };
  if (style) next.style = style;
  else delete next.style;
  return next;
}

function normalizeListTag(tagName, attribs) {
  return { tagName, attribs: stripListStyleNone(attribs) };
}

/**
 * Google Docs / Word paste often saves <li><p …>text</p></li>. Paragraph margins
 * break list marker alignment on the public site.
 */
function unwrapSingleParagraphInListItems(html) {
  return html.replace(
    /<li([^>]*)>\s*<p([^>]*)>([\s\S]*?)<\/p>\s*<\/li>/gi,
    (_, liAttrs, _pAttrs, inner) => `<li${liAttrs}>${inner}</li>`,
  );
}

const SANITIZE_OPTIONS = {
  allowedTags: [
    "a",
    "b",
    "blockquote",
    "br",
    "caption",
    "code",
    "col",
    "colgroup",
    "dd",
    "div",
    "dl",
    "dt",
    "em",
    "figcaption",
    "figure",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "hr",
    "i",
    "iframe",
    "img",
    "li",
    "ol",
    "p",
    "pre",
    "s",
    "span",
    "strong",
    "sub",
    "sup",
    "table",
    "tbody",
    "td",
    "tfoot",
    "th",
    "thead",
    "tr",
    "u",
    "ul",
    "video",
    "source",
  ],
  allowedAttributes: {
    "*": ["align", "class", "style", "title"],
    a: ["href", "name", "rel", "target"],
    col: ["span", "width"],
    iframe: [
      "allowfullscreen",
      "frameborder",
      "height",
      "src",
      "title",
      "width",
    ],
    img: ["alt", "class", "height", "src", "style", "title", "width", "align"],
    source: ["src", "type"],
    table: ["border", "cellpadding", "cellspacing", "width"],
    td: ["colspan", "headers", "rowspan", "width", "height"],
    th: ["abbr", "colspan", "headers", "rowspan", "scope", "width", "height"],
    video: ["controls", "height", "poster", "preload", "src", "width"],
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: {
    iframe: ["https"],
    img: ["http", "https"],
    source: ["http", "https"],
    video: ["http", "https"],
  },
  allowedIframeHostnames: [...ALLOWED_IFRAME_HOSTS],
  allowedStyles: {
    "*": Object.fromEntries(
      STYLE_PROPERTIES.map((property) => [property, [SAFE_STYLE_VALUE]]),
    ),
  },
  transformTags: {
    a: secureExternalLinks,
    img: keepSupportedInlineImage,
    ul: normalizeListTag,
    ol: normalizeListTag,
  },
  exclusiveFilter: (frame) =>
    (frame.tag === "img" && !frame.attribs.src) ||
    (frame.tag === "iframe" && !isAllowedIframeUrl(frame.attribs.src)),
};

export function sanitizePostHtml(html) {
  if (typeof html !== "string" || !html) return "";

  const sanitized = sanitizeHtml(html, SANITIZE_OPTIONS);
  return unwrapSingleParagraphInListItems(sanitized);
}
