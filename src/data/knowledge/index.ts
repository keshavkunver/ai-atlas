import type { Inspection } from "@/types/atlas";
import type { Claim, Term, VerificationStatus } from "@/types/knowledge";
import { sources } from "./sources";
import { claims, geographicEvidence } from "./claims";
import { terms } from "./terms";
export { sources, claims, terms };
export { geographicEvidence };
const normalize = (value: string) => value.trim().toLowerCase();
export function getTerm(idOrAlias: string): Term | undefined {
  const query = normalize(idOrAlias);
  return terms.find((term) =>
    [term.id, term.term, ...term.aliases].some(
      (value) => normalize(value) === query,
    ),
  );
}
export function searchTerms(query: string): Term[] {
  const value = normalize(query);
  return terms.filter((term) =>
    [term.term, ...term.aliases, term.definition].some((text) =>
      normalize(text).includes(value),
    ),
  );
}
export function termToInspection(term: Term): Inspection {
  return {
    id: `term-${term.id}`,
    title: term.term,
    subtitle: term.kind,
    description: term.definition,
    technical: term.technical,
    why: term.why,
    // Definitions are authored educational summaries, not toy numerical data.
    // Field-specific editorial reviews are displayed separately; never certify the whole item.
    classification: "Unknown",
    sources: term.sources,
    metrics: [
      {
        label: "Evidence scope",
        value: term.sources.length
          ? "Simplified definition with supporting references"
          : "Authored definition; source review pending",
      },
      ...(term.misconception
        ? [{ label: "Common misconception", value: term.misconception }]
        : []),
    ],
    nextLevel: term.level,
    related: term.relatedTermIds
      .map((id) => getTerm(id))
      .filter((value): value is Term => !!value)
      .map((value) => ({ label: value.term, level: value.level })),
  };
}
function isSourceUrl(value: string | undefined): boolean {
  try {
    const url = new URL(value ?? "");
    return url.protocol === "https:" && !!url.hostname;
  } catch {
    return false;
  }
}
const today = () => new Date().toISOString().slice(0, 10);
function dateValue(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const parsed = Date.parse(`${value}T00:00:00Z`);
  return Number.isFinite(parsed) &&
    new Date(parsed).toISOString().slice(0, 10) === value
    ? parsed
    : undefined;
}
export function getClaimStatus(
  claim: Claim,
  now = today(),
): VerificationStatus {
  if (!["Supported", "Partially supported"].includes(claim.verification))
    return claim.verification;
  if (
    !claim.reviewedDate ||
    !claim.evidence.length ||
    claim.evidence.some(
      (ref) => !isSourceUrl(sources[ref.sourceId]?.url) || !ref.locator.trim(),
    )
  )
    return "Unreviewed";
  if (geographicEvidence[claim.subjectId] && claim.reviewAfterDays !== 90)
    return "Unreviewed";
  const reviewed = dateValue(claim.reviewedDate),
    current = dateValue(now);
  if (reviewed === undefined || current === undefined || reviewed > current)
    return "Unreviewed";
  return claim.reviewAfterDays &&
    current - reviewed > claim.reviewAfterDays * 86400000
    ? "Stale"
    : claim.verification;
}
export function validateKnowledge(now = today()): string[] {
  const errors: string[] = [];
  const current = dateValue(now);
  if (current === undefined) return ["Invalid current date"];
  const checkDate = (date: string | undefined, owner: string) => {
    if (!date) return;
    const value = dateValue(date);
    if (value === undefined) errors.push(`${owner}: invalid date ${date}`);
    else if (value > current) errors.push(`${owner}: future date ${date}`);
  };
  const claimIds = new Set<string>();
  for (const claim of claims) {
    if (claimIds.has(claim.id)) errors.push(`${claim.id}: duplicate claim ID`);
    claimIds.add(claim.id);
    if (!claim.id || !claim.subjectId || !claim.statement.trim())
      errors.push(`${claim.id}: missing claim identity or statement`);
    if (["Supported", "Partially supported"].includes(claim.verification)) {
      if (!claim.evidence.length) errors.push(`${claim.id}: missing evidence`);
      if (!claim.reviewedDate) errors.push(`${claim.id}: missing review date`);
      if (geographicEvidence[claim.subjectId] && claim.reviewAfterDays !== 90)
        errors.push(`${claim.id}: geographic review interval must be 90 days`);
    }
    for (const evidence of claim.evidence) {
      if (!sources[evidence.sourceId])
        errors.push(`${claim.id}: unknown source ${evidence.sourceId}`);
      if (!evidence.locator.trim())
        errors.push(`${claim.id}: missing evidence locator`);
    }
    checkDate(claim.reviewedDate, claim.id);
    if (
      claim.reviewAfterDays !== undefined &&
      (!Number.isInteger(claim.reviewAfterDays) || claim.reviewAfterDays <= 0)
    )
      errors.push(`${claim.id}: invalid review interval`);
    if (getClaimStatus(claim, now) === "Stale")
      errors.push(`${claim.id}: stale evidence review`);
  }
  for (const [id, source] of Object.entries(sources)) {
    if (!isSourceUrl(source.url)) errors.push(`${id}: invalid source URL`);
    checkDate(source.verifiedDate, id);
    checkDate(source.publicationDate, id);
  }
  const termIds = new Set<string>();
  const names = new Map<string, string>();
  for (const term of terms) {
    if (termIds.has(term.id)) errors.push(`${term.id}: duplicate term ID`);
    termIds.add(term.id);
    if (!term.definition.trim() || !term.technical.trim())
      errors.push(`${term.id}: missing definition`);
    for (const value of [term.id, term.term, ...term.aliases]) {
      const key = normalize(value),
        existing = names.get(key);
      if (!key || (existing && existing !== term.id))
        errors.push(`${term.id}: ambiguous alias ${value}`);
      names.set(key, term.id);
    }
    for (const source of term.sources)
      if (!Object.values(sources).includes(source))
        errors.push(`${term.id}: unregistered source`);
  }
  for (const term of terms)
    for (const related of term.relatedTermIds)
      if (!termIds.has(related))
        errors.push(`${term.id}: missing related term ${related}`);
  return errors;
}
