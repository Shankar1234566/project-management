import {
  validateInput_24,
  normalizeRecord_24,
  filterAndSortRecords_24,
  paginateList_24,
  computeSummaryMetrics_24,
} from "../../src/lib/modules/diffEngine_v24.js";

export function run_diffEngine_v24_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_24(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for diffEngine_v24");

  const invalid = validateInput_24({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in diffEngine_v24");

  const normalized = normalizeRecord_24(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in diffEngine_v24");

  const filtered = filterAndSortRecords_24(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in diffEngine_v24");

  const page = paginateList_24(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in diffEngine_v24");

  const metrics = computeSummaryMetrics_24(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in diffEngine_v24");

  return { module: "diffEngine_v24", status: "passed" };
}
