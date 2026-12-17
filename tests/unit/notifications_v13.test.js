import {
  validateInput_13,
  normalizeRecord_13,
  filterAndSortRecords_13,
  paginateList_13,
  computeSummaryMetrics_13,
} from "../../src/lib/modules/notifications_v13.js";

export function run_notifications_v13_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_13(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for notifications_v13");

  const invalid = validateInput_13({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in notifications_v13");

  const normalized = normalizeRecord_13(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in notifications_v13");

  const filtered = filterAndSortRecords_13(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in notifications_v13");

  const page = paginateList_13(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in notifications_v13");

  const metrics = computeSummaryMetrics_13(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in notifications_v13");

  return { module: "notifications_v13", status: "passed" };
}
