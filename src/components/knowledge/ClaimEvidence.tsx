import { getClaimStatus, sources } from "@/data/knowledge";
import type { Claim } from "@/types/knowledge";
import styles from "./knowledge.module.css";
export function ClaimEvidence({ claims }: { claims: Claim[] }) {
  if (!claims.length) return null;
  return (
    <section
      className={styles.evidence}
      aria-label="Claim evidence and limitations"
    >
      <h3>Claim-level evidence</h3>
      {claims.map((claim) => {
        const status = getClaimStatus(claim);
        const summary =
          claim.classification === "Illustrative example"
            ? "Illustrative"
            : claim.classification === "Unknown"
              ? "Unknown"
              : status;
        return (
          <article key={claim.id} className={styles.claim}>
            <div className={styles.claimHeading}>
              <h4>{claim.label}</h4>
              <span className={styles.claimStatus} data-status={summary}>
                {summary}
              </span>
            </div>
            <p>{claim.statement}</p>
            <details>
              <summary
                aria-label={`Evidence and review details for ${claim.label}`}
              >
                Evidence and review details
              </summary>
              <dl className={styles.claimMetadata}>
                <div>
                  <dt>Classification</dt>
                  <dd>{claim.classification}</dd>
                </div>
                <div>
                  <dt>Review status</dt>
                  <dd>{status}</dd>
                </div>
                <div>
                  <dt>Reviewed</dt>
                  <dd>
                    {claim.reviewedDate ? (
                      <time dateTime={claim.reviewedDate}>
                        {claim.reviewedDate}
                      </time>
                    ) : (
                      "Not reviewed"
                    )}
                  </dd>
                </div>
                {claim.reviewAfterDays !== undefined && (
                  <div>
                    <dt>Review interval</dt>
                    <dd>{claim.reviewAfterDays} days</dd>
                  </div>
                )}
                {claim.scope && (
                  <div>
                    <dt>Scope</dt>
                    <dd>{claim.scope}</dd>
                  </div>
                )}
                {claim.unit && (
                  <div>
                    <dt>Unit</dt>
                    <dd>{claim.unit}</dd>
                  </div>
                )}
              </dl>
              {claim.evidence.length ? (
                <ul
                  className={styles.sources}
                  aria-label={`Sources for ${claim.label}`}
                >
                  {claim.evidence.map((reference, index) => {
                    const source = sources[reference.sourceId];
                    return (
                      <li key={`${reference.sourceId}-${index}`}>
                        {source?.url ? (
                          <a href={source.url} target="_blank" rel="noreferrer">
                            {source.name}{" "}
                            <span className={styles.kind}>(opens new tab)</span>
                          </a>
                        ) : (
                          <span>{source?.name ?? "Source unavailable"}</span>
                        )}
                        <span className={styles.sourceDetail}>
                          {reference.locator || "Locator not recorded"}
                        </span>
                        {source?.limitations && (
                          <span className={styles.sourceDetail}>
                            {source.limitations}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>
                  {claim.classification === "Illustrative example"
                    ? "Authored illustration; no facility measurement claimed."
                    : "No operational measurements adopted."}
                </p>
              )}
              {claim.limitations && (
                <p>
                  <strong>Limitations: </strong>
                  {claim.limitations}
                </p>
              )}
            </details>
          </article>
        );
      })}
    </section>
  );
}
