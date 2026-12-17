import {
  validateInput_11,
  normalizeRecord_11,
  filterAndSortRecords_11,
  paginateList_11,
  computeSummaryMetrics_11,
} from "../../src/lib/modules/session_v11.js";

export function run_session_v11_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_11(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for session_v11");

  const invalid = validateInput_11({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in session_v11");

  const normalized = normalizeRecord_11(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in session_v11");

  const filtered = filterAndSortRecords_11(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in session_v11");

  const page = paginateList_11(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in session_v11");

  const metrics = computeSummaryMetrics_11(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in session_v11");

  return { module: "session_v11", status: "passed" };
}
