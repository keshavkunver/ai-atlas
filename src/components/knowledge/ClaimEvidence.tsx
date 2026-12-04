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
      <h3>Evidence and limits</h3>
      {claims.map((claim) => (
        <article key={claim.id} className={styles.claim}>
          <h4>{claim.label}</h4>
          <p>{claim.statement}</p>
          <dl className={styles.claimMetadata}>
            <div>
              <dt>Classification</dt>
              <dd>{claim.classification}</dd>
            </div>
            <div>
              <dt>Review status</dt>
              <dd>{getClaimStatus(claim)}</dd>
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
            <p>No supporting evidence recorded.</p>
          )}
          {claim.limitations && (
            <p>
              <strong>Limitations: </strong>
              {claim.limitations}
            </p>
          )}
        </article>
      ))}
    </section>
  );
}
