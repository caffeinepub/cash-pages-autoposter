# Specification

## Summary
**Goal:** Add “Most Effective” draft generation by selecting the single best-performing cash-page link, and make weighted-rotated selection work for any number of links.

**Planned changes:**
- Add a backend method to deterministically return the best-performing cash page link using stored metrics (successCount desc, then weight desc, then id asc), without mutating state and with a clear error when none exist.
- Update the Draft Generator UI to include an additional action to generate a draft using the backend-selected best-performing link while keeping the existing “Generate Draft” behavior unchanged.
- Remove the hardcoded “max 10 links” assumption from weighted-rotated draft generation so selection works with any number of stored cash pages (avoiding invalid index traps).

**User-visible outcome:** Users can generate drafts either with the existing weighted-rotated flow or with a new “most effective” option that appends the best-performing cash-page URL to their text, and draft generation works reliably regardless of how many links are stored.
