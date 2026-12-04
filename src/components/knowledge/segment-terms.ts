export interface TermSegment {
  text: string;
  termId?: string;
}
interface MatchableTerm {
  id: string;
  term: string;
  aliases: readonly string[];
}
/** Segment only the authored passage passed by its caller; never modify markup. */
export function segmentTerms(
  text: string,
  terms: readonly MatchableTerm[],
): TermSegment[] {
  const aliases = terms
    .flatMap((term) =>
      [term.term, ...term.aliases]
        .filter((alias) => alias.trim().length > 0)
        .map((alias) => ({ alias, id: term.id })),
    )
    .sort((a, b) => b.alias.length - a.alias.length);
  if (!text) return [];
  if (!aliases.length) return [{ text }];
  const escape = (value: string) =>
    value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}\\p{M}_])(?:${aliases.map(({ alias }) => escape(alias)).join("|")})(?![\\p{L}\\p{N}\\p{M}_])`,
    "giu",
  );
  const seen = new Set<string>();
  const segments: TermSegment[] = [];
  let cursor = 0;
  for (const match of text.matchAll(pattern)) {
    const id = aliases.find(
      ({ alias }) => alias.toLowerCase() === match[0].toLowerCase(),
    )!.id;
    if (seen.has(id)) continue;
    if (match.index > cursor)
      segments.push({ text: text.slice(cursor, match.index) });
    segments.push({ text: match[0], termId: id });
    seen.add(id);
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
}
