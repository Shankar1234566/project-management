import {
  validateInput_5,
  normalizeRecord_5,
  filterAndSortRecords_5,
  paginateList_5,
  computeSummaryMetrics_5,
} from "../../src/lib/modules/search_v5.js";

export function run_search_v5_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_5(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for search_v5");

  const invalid = validateInput_5({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in search_v5");

  const normalized = normalizeRecord_5(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in search_v5");

  const filtered = filterAndSortRecords_5(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in search_v5");

  const page = paginateList_5(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in search_v5");

  const metrics = computeSummaryMetrics_5(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in search_v5");

  return { module: "search_v5", status: "passed" };
}
