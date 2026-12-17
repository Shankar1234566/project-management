import {
  validateInput_18,
  normalizeRecord_18,
  filterAndSortRecords_18,
  paginateList_18,
  computeSummaryMetrics_18,
} from "../../src/lib/modules/currency_v18.js";

export function run_currency_v18_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_18(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for currency_v18");

  const invalid = validateInput_18({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in currency_v18");

  const normalized = normalizeRecord_18(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in currency_v18");

  const filtered = filterAndSortRecords_18(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in currency_v18");

  const page = paginateList_18(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in currency_v18");

  const metrics = computeSummaryMetrics_18(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in currency_v18");

  return { module: "currency_v18", status: "passed" };
}
