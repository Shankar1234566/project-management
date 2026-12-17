import {
  validateInput_19,
  normalizeRecord_19,
  filterAndSortRecords_19,
  paginateList_19,
  computeSummaryMetrics_19,
} from "../../src/lib/modules/sanitizer_v19.js";

export function run_sanitizer_v19_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_19(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for sanitizer_v19");

  const invalid = validateInput_19({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in sanitizer_v19");

  const normalized = normalizeRecord_19(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in sanitizer_v19");

  const filtered = filterAndSortRecords_19(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in sanitizer_v19");

  const page = paginateList_19(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in sanitizer_v19");

  const metrics = computeSummaryMetrics_19(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in sanitizer_v19");

  return { module: "sanitizer_v19", status: "passed" };
}
