import {
  validateInput_23,
  normalizeRecord_23,
  filterAndSortRecords_23,
  paginateList_23,
  computeSummaryMetrics_23,
} from "../../src/lib/modules/stateSnapshot_v23.js";

export function run_stateSnapshot_v23_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_23(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for stateSnapshot_v23");

  const invalid = validateInput_23({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in stateSnapshot_v23");

  const normalized = normalizeRecord_23(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in stateSnapshot_v23");

  const filtered = filterAndSortRecords_23(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in stateSnapshot_v23");

  const page = paginateList_23(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in stateSnapshot_v23");

  const metrics = computeSummaryMetrics_23(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in stateSnapshot_v23");

  return { module: "stateSnapshot_v23", status: "passed" };
}
