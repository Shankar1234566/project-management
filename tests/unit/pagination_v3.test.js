import {
  validateInput_3,
  normalizeRecord_3,
  filterAndSortRecords_3,
  paginateList_3,
  computeSummaryMetrics_3,
} from "../../src/lib/modules/pagination_v3.js";

export function run_pagination_v3_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_3(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for pagination_v3");

  const invalid = validateInput_3({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in pagination_v3");

  const normalized = normalizeRecord_3(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in pagination_v3");

  const filtered = filterAndSortRecords_3(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in pagination_v3");

  const page = paginateList_3(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in pagination_v3");

  const metrics = computeSummaryMetrics_3(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in pagination_v3");

  return { module: "pagination_v3", status: "passed" };
}
