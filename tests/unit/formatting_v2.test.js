import {
  validateInput_2,
  normalizeRecord_2,
  filterAndSortRecords_2,
  paginateList_2,
  computeSummaryMetrics_2,
} from "../../src/lib/modules/formatting_v2.js";

export function run_formatting_v2_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_2(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for formatting_v2");

  const invalid = validateInput_2({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in formatting_v2");

  const normalized = normalizeRecord_2(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in formatting_v2");

  const filtered = filterAndSortRecords_2(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in formatting_v2");

  const page = paginateList_2(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in formatting_v2");

  const metrics = computeSummaryMetrics_2(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in formatting_v2");

  return { module: "formatting_v2", status: "passed" };
}
