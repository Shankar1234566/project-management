import {
  validateInput_15,
  normalizeRecord_15,
  filterAndSortRecords_15,
  paginateList_15,
  computeSummaryMetrics_15,
} from "../../src/lib/modules/exportHelper_v15.js";

export function run_exportHelper_v15_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_15(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for exportHelper_v15");

  const invalid = validateInput_15({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in exportHelper_v15");

  const normalized = normalizeRecord_15(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in exportHelper_v15");

  const filtered = filterAndSortRecords_15(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in exportHelper_v15");

  const page = paginateList_15(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in exportHelper_v15");

  const metrics = computeSummaryMetrics_15(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in exportHelper_v15");

  return { module: "exportHelper_v15", status: "passed" };
}
