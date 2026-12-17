import {
  validateInput_10,
  normalizeRecord_10,
  filterAndSortRecords_10,
  paginateList_10,
  computeSummaryMetrics_10,
} from "../../src/lib/modules/rateLimiter_v10.js";

export function run_rateLimiter_v10_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_10(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for rateLimiter_v10");

  const invalid = validateInput_10({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in rateLimiter_v10");

  const normalized = normalizeRecord_10(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in rateLimiter_v10");

  const filtered = filterAndSortRecords_10(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in rateLimiter_v10");

  const page = paginateList_10(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in rateLimiter_v10");

  const metrics = computeSummaryMetrics_10(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in rateLimiter_v10");

  return { module: "rateLimiter_v10", status: "passed" };
}
