/**
 * Shapes review articles for reading:
 * - the "Quick Verdict" section becomes a highlighted box
 * - "Pros:" and "Cons:" lists get their own look
 * - wide tables scroll inside a wrapper instead of the whole page
 * - outbound links open in a new tab, affiliate links are marked as sponsored
 */
export const AFFILIATE = /[?&](ref|aff|aff_id|affiliate|tag|via|fpr|irclickid)=/i;

const textOf = node =>
  node.type === "text"
    ? node.value
    : (node.children ?? []).map(textOf).join("");

const isElement = (node, name) =>
  node?.type === "element" && node.tagName === name;

const element = (tagName, properties, children) => ({
  type: "element",
  tagName,
  properties,
  children,
});

function wrapVerdict(root) {
  const start = root.children.findIndex(
    node => isElement(node, "h2") && /^quick verdict/i.test(textOf(node))
  );
  if (start === -1) return;
  let end = start + 1;
  while (
    end < root.children.length &&
    !isElement(root.children[end], "h2") &&
    !isElement(root.children[end], "hr")
  )
    end++;
  const inner = root.children.slice(start, end);
  root.children.splice(
    start,
    end - start,
    element("section", { className: ["verdict"] }, inner)
  );
}

const kindOf = node => {
  const match = textOf(node)
    .trim()
    .match(/^(pros|cons):/i);
  return match?.[1].toLowerCase();
};

function visit(node, siteHost) {
  const children = node.children ?? [];
  children.forEach((child, index) => {
    if (child.type !== "element") return;

    if (child.tagName === "li" && kindOf(child)) {
      child.properties = { ...child.properties, className: [kindOf(child)] };
    }

    // "**Pros:**" as a paragraph followed by the list.
    if (child.tagName === "p" && /^(pros|cons):$/i.test(textOf(child).trim())) {
      const list = children
        .slice(index + 1)
        .find(next => next.type === "element");
      if (isElement(list, "ul")) {
        list.properties = { ...list.properties, className: [kindOf(child)] };
      }
    }

    if (child.tagName === "a") {
      const href = String(child.properties?.href ?? "");
      if (/^https?:/i.test(href) && new URL(href).host !== siteHost) {
        child.properties.target = "_blank";
        const sponsored = AFFILIATE.test(href);
        child.properties.rel = sponsored
          ? ["sponsored", "noopener"]
          : ["noopener"];
        // The shop link stands alone in its paragraph: show it as a button.
        if (sponsored && node.tagName === "p" && children.length === 1) {
          child.properties.className = ["shop-link"];
        }
      }
    }

    visit(child, siteHost);

    if (child.tagName === "table") {
      children[index] = element(
        "div",
        {
          className: ["table-scroll"],
          tabIndex: 0,
          role: "region",
          ariaLabel: "Comparison table",
        },
        [child]
      );
    }
  });
}

export function rehypeReview({ site }) {
  const siteHost = new URL(site).host;
  return root => {
    visit(root, siteHost);
    wrapVerdict(root);
  };
}
