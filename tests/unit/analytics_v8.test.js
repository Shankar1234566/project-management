import {
  validateInput_8,
  normalizeRecord_8,
  filterAndSortRecords_8,
  paginateList_8,
  computeSummaryMetrics_8,
} from "../../src/lib/modules/analytics_v8.js";

export function run_analytics_v8_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_8(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for analytics_v8");

  const invalid = validateInput_8({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in analytics_v8");

  const normalized = normalizeRecord_8(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in analytics_v8");

  const filtered = filterAndSortRecords_8(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in analytics_v8");

  const page = paginateList_8(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in analytics_v8");

  const metrics = computeSummaryMetrics_8(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in analytics_v8");

  return { module: "analytics_v8", status: "passed" };
}
