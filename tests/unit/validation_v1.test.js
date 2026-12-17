import {
  validateInput_1,
  normalizeRecord_1,
  filterAndSortRecords_1,
  paginateList_1,
  computeSummaryMetrics_1,
} from "../../src/lib/modules/validation_v1.js";

export function run_validation_v1_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_1(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for validation_v1");

  const invalid = validateInput_1({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in validation_v1");

  const normalized = normalizeRecord_1(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in validation_v1");

  const filtered = filterAndSortRecords_1(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in validation_v1");

  const page = paginateList_1(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in validation_v1");

  const metrics = computeSummaryMetrics_1(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in validation_v1");

  return { module: "validation_v1", status: "passed" };
}
