import {
  validateInput_16,
  normalizeRecord_16,
  filterAndSortRecords_16,
  paginateList_16,
  computeSummaryMetrics_16,
} from "../../src/lib/modules/importParser_v16.js";

export function run_importParser_v16_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_16(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for importParser_v16");

  const invalid = validateInput_16({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in importParser_v16");

  const normalized = normalizeRecord_16(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in importParser_v16");

  const filtered = filterAndSortRecords_16(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in importParser_v16");

  const page = paginateList_16(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in importParser_v16");

  const metrics = computeSummaryMetrics_16(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in importParser_v16");

  return { module: "importParser_v16", status: "passed" };
}
