import {
  validateInput_17,
  normalizeRecord_17,
  filterAndSortRecords_17,
  paginateList_17,
  computeSummaryMetrics_17,
} from "../../src/lib/modules/dateUtils_v17.js";

export function run_dateUtils_v17_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_17(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for dateUtils_v17");

  const invalid = validateInput_17({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in dateUtils_v17");

  const normalized = normalizeRecord_17(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in dateUtils_v17");

  const filtered = filterAndSortRecords_17(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in dateUtils_v17");

  const page = paginateList_17(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in dateUtils_v17");

  const metrics = computeSummaryMetrics_17(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in dateUtils_v17");

  return { module: "dateUtils_v17", status: "passed" };
}
