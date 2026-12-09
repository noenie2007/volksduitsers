const params = new URLSearchParams(window.location.search);
const highlight = params.get("highlight");

if (highlight) {
    const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(${escaped})`, "gi");

    function walk(node) {
        if (node.nodeType === 3) {
            if (regex.test(node.nodeValue)) {
                const span = document.createElement("span");
                span.innerHTML = node.nodeValue.replace(regex, '<span class="highlight">$1</span>');
                node.replaceWith(span);
            }
        } else if (node.nodeType === 1 && !["SCRIPT", "STYLE"].includes(node.tagName)) {
            node.childNodes.forEach(walk);
        }
    }

    walk(document.querySelector("main"));
}
