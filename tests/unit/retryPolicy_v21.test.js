import {
  validateInput_21,
  normalizeRecord_21,
  filterAndSortRecords_21,
  paginateList_21,
  computeSummaryMetrics_21,
} from "../../src/lib/modules/retryPolicy_v21.js";

export function run_retryPolicy_v21_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_21(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for retryPolicy_v21");

  const invalid = validateInput_21({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in retryPolicy_v21");

  const normalized = normalizeRecord_21(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in retryPolicy_v21");

  const filtered = filterAndSortRecords_21(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in retryPolicy_v21");

  const page = paginateList_21(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in retryPolicy_v21");

  const metrics = computeSummaryMetrics_21(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in retryPolicy_v21");

  return { module: "retryPolicy_v21", status: "passed" };
}
