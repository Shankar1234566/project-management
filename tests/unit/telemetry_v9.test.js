import {
  validateInput_9,
  normalizeRecord_9,
  filterAndSortRecords_9,
  paginateList_9,
  computeSummaryMetrics_9,
} from "../../src/lib/modules/telemetry_v9.js";

export function run_telemetry_v9_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_9(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for telemetry_v9");

  const invalid = validateInput_9({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in telemetry_v9");

  const normalized = normalizeRecord_9(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in telemetry_v9");

  const filtered = filterAndSortRecords_9(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in telemetry_v9");

  const page = paginateList_9(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in telemetry_v9");

  const metrics = computeSummaryMetrics_9(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in telemetry_v9");

  return { module: "telemetry_v9", status: "passed" };
}
