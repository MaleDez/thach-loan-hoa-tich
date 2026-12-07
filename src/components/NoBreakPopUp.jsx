const NO_BREAK_PATTERN =
  /(Pop-up|pop-up|POP-UP|bộ 5 Postcard|5 Postcard|5 Art Print|5 Bookmark)/;

export default function NoBreakPopUp({ text }) {
  if (typeof text !== 'string') return text;
  const parts = text.split(NO_BREAK_PATTERN);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    NO_BREAK_PATTERN.test(part) ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}
