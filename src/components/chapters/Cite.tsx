import type { Claim, RecordEntry } from "@/data/types";

/**
 * Every claim keeps its source ids in the data and in the structured data
 * (see lib/seo), but the pages no longer print source numbers or lists:
 * they read as clutter in the museum. Kept as a component so the claims stay
 * wired to their sources.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Cite(_: { ids?: string[]; record: RecordEntry }) {
  return null;
}

/** Editorial text with its sources, and a visible flag when still unverified. */
export function ClaimText({ claim, record }: { claim: Claim; record: RecordEntry }) {
  return (
    <>
      {claim.text}
      <Cite ids={claim.sourceIds} record={record} />
      {claim.draft && (
        <span className="draft" title="This statement relies on a secondary source and is awaiting editorial verification.">
          Pending verification
        </span>
      )}
    </>
  );
}
