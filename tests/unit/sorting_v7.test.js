import {
  validateInput_7,
  normalizeRecord_7,
  filterAndSortRecords_7,
  paginateList_7,
  computeSummaryMetrics_7,
} from "../../src/lib/modules/sorting_v7.js";

export function run_sorting_v7_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_7(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for sorting_v7");

  const invalid = validateInput_7({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in sorting_v7");

  const normalized = normalizeRecord_7(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in sorting_v7");

  const filtered = filterAndSortRecords_7(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in sorting_v7");

  const page = paginateList_7(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in sorting_v7");

  const metrics = computeSummaryMetrics_7(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in sorting_v7");

  return { module: "sorting_v7", status: "passed" };
}
