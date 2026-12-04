import { matchFactReview, reviewSources } from "@/data/reviews";
export function EditorialEvidence({
  subjectId,
  fields,
}: {
  subjectId: string;
  fields: Record<string, string | undefined>;
}) {
  const matches = Object.entries(fields).flatMap(([field, text]) =>
    text ? [matchFactReview(subjectId, field, text)].filter((r) => !!r) : [],
  );
  if (!matches.length) return null;
  return (
    <details>
      <summary>Editorial review · {matches.length} fields</summary>
      <p>
        Agent-assisted source review. Verdicts apply only to the wording and
        scope below; illustrative examples and assumptions are not measured
        facts.
      </p>
      {matches.map((r) => (
        <section key={r.id}>
          <strong>
            {r.field}: {r.verdict}
          </strong>
          <p>{r.scope}</p>
          <small>Reviewed {r.reviewedDate}</small>
          {r.evidence.length > 0 && (
            <ul>
              {r.evidence.map((e, i) => (
                <li key={i}>
                  <a
                    href={reviewSources[e.sourceId].url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {reviewSources[e.sourceId].name}
                  </a>{" "}
                  — {e.locator}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </details>
  );
}
