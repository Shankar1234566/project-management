import {
  validateInput_12,
  normalizeRecord_12,
  filterAndSortRecords_12,
  paginateList_12,
  computeSummaryMetrics_12,
} from "../../src/lib/modules/permissions_v12.js";

export function run_permissions_v12_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_12(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for permissions_v12");

  const invalid = validateInput_12({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in permissions_v12");

  const normalized = normalizeRecord_12(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in permissions_v12");

  const filtered = filterAndSortRecords_12(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in permissions_v12");

  const page = paginateList_12(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in permissions_v12");

  const metrics = computeSummaryMetrics_12(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in permissions_v12");

  return { module: "permissions_v12", status: "passed" };
}
