// Converts markdown bold, italic, code, and links to HTML (server-safe, no XSS via URLs)
export function renderLine(text: string): string {
  return text
    // links: [text](url) — http/https only
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, (_, t, u) => {
      const safe = u.replace(/"/g, "%22");
      return `<a href="${safe}" target="_blank" rel="noopener noreferrer" class="underline hover:no-underline">${t}</a>`;
    })
    // strip non-http links like mailto: ones wrapped in _()_
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    // bold
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    // inline code
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 text-xs rounded">$1</code>')
    // italic * (after bold)
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    // italic _ — only when not flanked by alphanumeric (avoids filenames like foo_bar_baz)
    .replace(/(?<![a-zA-Z0-9])_([^_]+?)_(?![a-zA-Z0-9])/g, "<em>$1</em>")
    // em dash
    .replace(/ — /g, " &mdash; ");
}
