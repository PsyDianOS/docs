// Renders ```mermaid code blocks as diagrams, the way GitHub does.
// Mermaid is loaded only on pages that contain a diagram, and follows the
// light or dark mdBook theme.
(function () {
  const blocks = document.querySelectorAll("code.language-mermaid");
  if (!blocks.length) return;

  const script = document.createElement("script");
  script.src = "https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js";
  script.onload = function () {
    blocks.forEach(function (code) {
      const diagram = document.createElement("pre");
      diagram.className = "mermaid";
      diagram.textContent = code.textContent;
      code.parentElement.replaceWith(diagram);
    });
    const dark = ["coal", "navy", "ayu"].some(function (theme) {
      return document.documentElement.classList.contains(theme);
    });
    mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "default" });
    mermaid.run();
  };
  document.head.appendChild(script);
})();
