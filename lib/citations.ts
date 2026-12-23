export type AnswerPart = { type: "text"; value: string } | { type: "cite"; n: number };

// Splits "You get 20 days [1]." into text and citation parts. A [n] with no matching source is
// left as plain text, so the UI never shows a chip that opens nothing.
export function splitCitations(text: string, sourceNumbers: number[]): AnswerPart[] {
  const known = new Set(sourceNumbers);
  const parts: AnswerPart[] = [];
  let last = 0;
  for (const match of text.matchAll(/\[(\d+)\]/g)) {
    const n = Number(match[1]);
    if (!known.has(n)) continue;
    if (match.index > last) parts.push({ type: "text", value: text.slice(last, match.index) });
    parts.push({ type: "cite", n });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ type: "text", value: text.slice(last) });
  return parts;
}
