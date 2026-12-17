import {
  validateInput_20,
  normalizeRecord_20,
  filterAndSortRecords_20,
  paginateList_20,
  computeSummaryMetrics_20,
} from "../../src/lib/modules/errorMapper_v20.js";

export function run_errorMapper_v20_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_20(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for errorMapper_v20");

  const invalid = validateInput_20({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in errorMapper_v20");

  const normalized = normalizeRecord_20(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in errorMapper_v20");

  const filtered = filterAndSortRecords_20(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in errorMapper_v20");

  const page = paginateList_20(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in errorMapper_v20");

  const metrics = computeSummaryMetrics_20(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in errorMapper_v20");

  return { module: "errorMapper_v20", status: "passed" };
}
