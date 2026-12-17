import {
  validateInput_6,
  normalizeRecord_6,
  filterAndSortRecords_6,
  paginateList_6,
  computeSummaryMetrics_6,
} from "../../src/lib/modules/filtering_v6.js";

export function run_filtering_v6_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_6(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for filtering_v6");

  const invalid = validateInput_6({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in filtering_v6");

  const normalized = normalizeRecord_6(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in filtering_v6");

  const filtered = filterAndSortRecords_6(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in filtering_v6");

  const page = paginateList_6(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in filtering_v6");

  const metrics = computeSummaryMetrics_6(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in filtering_v6");

  return { module: "filtering_v6", status: "passed" };
}
