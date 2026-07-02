
const ALLOWED_TAGS = new Set([
  "B",
  "STRONG",
  "I",
  "EM",
  "U",
  "P",
  "BR",
  "UL",
  "OL",
  "LI",
  "A",
  "H3",
  "BLOCKQUOTE",
]);

function sanitizeNode(node, doc) {
  if (node.nodeType === Node.TEXT_NODE) return node.cloneNode(true);
  if (node.nodeType !== Node.ELEMENT_NODE) return null;

  const tag = node.tagName.toUpperCase();
  const children = Array.from(node.childNodes)
    .map((child) => sanitizeNode(child, doc))
    .filter(Boolean);

  if (!ALLOWED_TAGS.has(tag)) {
    const frag = doc.createDocumentFragment();
    children.forEach((c) => frag.appendChild(c));
    return frag;
  }

  const el = doc.createElement(tag.toLowerCase());

  if (tag === "A") {
    const href = node.getAttribute("href") || "";
    if (/^https?:\/\//i.test(href)) {
      el.setAttribute("href", href);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  }

  children.forEach((c) => el.appendChild(c));
  return el;
}

export function sanitizeHtml(html) {
  if (!html || typeof window === "undefined") return html || "";
  const doc = document.implementation.createHTMLDocument("sanitize");
  const container = doc.createElement("div");
  container.innerHTML = html;

  const output = doc.createElement("div");
  Array.from(container.childNodes).forEach((child) => {
    const clean = sanitizeNode(child, doc);
    if (clean) output.appendChild(clean);
  });
  return output.innerHTML;
}

export function stripHtml(html) {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}
