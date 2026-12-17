import {
  validateInput_25,
  normalizeRecord_25,
  filterAndSortRecords_25,
  paginateList_25,
  computeSummaryMetrics_25,
} from "../../src/lib/modules/configLoader_v25.js";

export function run_configLoader_v25_tests() {
  const sample = [
    { id: "1", name: "Primary Item", category: "core", priority: 5, active: true, tags: ["v1"] },
    { id: "2", name: "Secondary Item", category: "ops", priority: 2, active: false, tags: ["v2"] },
  ];

  const valid = validateInput_25(sample[0]);
  if (!valid.valid) throw new Error("Expected valid input for configLoader_v25");

  const invalid = validateInput_25({});
  if (invalid.valid) throw new Error("Expected invalid input for empty object in configLoader_v25");

  const normalized = normalizeRecord_25(sample[0]);
  if (normalized.slug !== "primary-item") throw new Error("Slug normalization mismatch in configLoader_v25");

  const filtered = filterAndSortRecords_25(sample, { onlyActive: true });
  if (filtered.length !== 1) throw new Error("Active filter mismatch in configLoader_v25");

  const page = paginateList_25(sample, 1, 1);
  if (page.pagination.totalPages !== 2) throw new Error("Pagination totalPages mismatch in configLoader_v25");

  const metrics = computeSummaryMetrics_25(sample);
  if (metrics.total !== 2 || metrics.active !== 1) throw new Error("Metrics mismatch in configLoader_v25");

  return { module: "configLoader_v25", status: "passed" };
}
