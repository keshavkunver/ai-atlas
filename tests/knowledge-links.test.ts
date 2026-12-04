import { it, expect } from "vitest";
import { mkdirSync, writeFileSync } from "node:fs";
import { sources } from "../src/data/knowledge";
/** Opt-in: HTTP availability never establishes whether evidence supports a claim. */
it.skipIf(process.env.ATLAS_CHECK_LINKS !== "1")(
  "reports source availability without certifying facts",
  async () => {
    const results: { url: string; status: number; finalUrl: string }[] = [];
    const broken: string[] = [];
    const review: string[] = [];
    const urls = [
      ...new Set(
        Object.values(sources)
          .map((s) => s.url)
          .filter((url): url is string => !!url),
      ),
    ];
    for (let i = 0; i < urls.length; i += 3) {
      await Promise.all(
        urls.slice(i, i + 3).map(async (url) => {
          try {
            const response = await fetch(url, {
              redirect: "follow",
              signal: AbortSignal.timeout(15000),
              headers: { "User-Agent": "AI-Atlas-Source-Link-Check/1.0" },
            });
            await response.body?.cancel();
            const result = {
              url,
              status: response.status,
              finalUrl: response.url,
            };
            results.push(result);
            if (response.status === 404 || response.status === 410)
              broken.push(`${response.status}: ${url}`);
            else if (!response.ok) review.push(`${response.status}: ${url}`);
          } catch (error) {
            review.push(
              `Unavailable: ${url} (${error instanceof Error ? error.message : "request failed"})`,
            );
          }
        }),
      );
    }
    if (review.length)
      console.warn(
        "MANUAL LINK REVIEW (blocked/failed requests are not proof of false claims):\n" +
          review.join("\n"),
      );
    const report = {
      checkedAt: new Date().toISOString(),
      results,
      broken,
      manualReview: review,
    };
    mkdirSync("test-results", { recursive: true });
    writeFileSync(
      "test-results/source-links.json",
      JSON.stringify(report, null, 2),
    );
    process.stdout.write(
      JSON.stringify({ checked: urls.length, broken, manualReview: review }) +
        "\n",
    );
    expect(
      broken,
      "Confirmed missing documents need a new reviewed source or a downgraded claim.",
    ).toEqual([]);
  },
  150000,
);
