import {
  validateInput_14,
  normalizeRecord_14,
  filterAndSortRecords_14,
  paginateList_14,
  computeSummaryMetrics_14,
} from "../../src/lib/modules/auditLog_v14.js";

export function run_auditLog_v14_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_14(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for auditLog_v14");

  const invalid = validateInput_14({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in auditLog_v14");

  const normalized = normalizeRecord_14(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in auditLog_v14");

  const filtered = filterAndSortRecords_14(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in auditLog_v14");

  const page = paginateList_14(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in auditLog_v14");

  const metrics = computeSummaryMetrics_14(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in auditLog_v14");

  return { module: "auditLog_v14", status: "passed" };
}
