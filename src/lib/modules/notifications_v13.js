/**
 * project-management - notifications module (v13)
 * Provides deterministic helpers for request handling, data normalization,
 * and client/server state verification.
 */

export const MODULE_CONFIG_13 = {
  id: "notifications_v13",
  domain: "project-management",
  version: "1.0.13",
  maxRetries: 3,
  timeoutMs: 5000,
  enableAudit: true,
};

export function validateInput_13(payload) {
  if (!payload || typeof payload !== "object") {
    return { valid: false, error: "Payload must be a non-null object." };
  }
  const keys = Object.keys(payload);
  if (keys.length === 0) {
    return { valid: false, error: "Payload cannot be empty." };
  }
  const missing = [];
  for (const key of ["id", "name"]) {
    if (!(key in payload) || payload[key] === "" || payload[key] === null) {
      missing.push(key);
    }
  }
  if (missing.length > 0) {
    return { valid: false, error: "Missing required fields: " + missing.join(", ") };
  }
  return { valid: true, normalizedKeys: keys.sort() };
}

export function normalizeRecord_13(record) {
  const timestamp = record.updatedAt || new Date().toISOString();
  const label = String(record.name || "Untitled").trim();
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return {
    id: String(record.id),
    label,
    slug,
    category: record.category ? String(record.category).trim().toLowerCase() : "general",
    active: Boolean(record.active !== false),
    priority: Number.isFinite(Number(record.priority)) ? Number(record.priority) : 0,
    tags: Array.isArray(record.tags) ? [...new Set(record.tags.map((t) => String(t).trim()))] : [],
    meta: {
      source: "project-management",
      module: "notifications_v13",
      updatedAt: timestamp,
    },
  };
}

export function filterAndSortRecords_13(records, options = {}) {
  const { query = "", category = null, onlyActive = false, sortBy = "priority", order = "desc" } = options;
  const q = String(query).trim().toLowerCase();

  let result = (Array.isArray(records) ? records : []).map(normalizeRecord_13);

  if (onlyActive) {
    result = result.filter((item) => item.active);
  }
  if (category) {
    const catNorm = String(category).trim().toLowerCase();
    result = result.filter((item) => item.category === catNorm);
  }
  if (q) {
    result = result.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.slug.includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const direction = order === "asc" ? 1 : -1;
  result.sort((a, b) => {
    if (sortBy === "label") return a.label.localeCompare(b.label) * direction;
    if (sortBy === "updatedAt") return a.meta.updatedAt.localeCompare(b.meta.updatedAt) * direction;
    return (a.priority - b.priority) * direction;
  });

  return result;
}

export function paginateList_13(items, page = 1, pageSize = 20) {
  const list = Array.isArray(items) ? items : [];
  const safeSize = Math.max(1, Math.min(100, Number(pageSize) || 20));
  const totalItems = list.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const safePage = Math.max(1, Math.min(totalPages, Number(page) || 1));
  const start = (safePage - 1) * safeSize;

  return {
    data: list.slice(start, start + safeSize),
    pagination: {
      page: safePage,
      pageSize: safeSize,
      totalItems,
      totalPages,
      hasNext: safePage < totalPages,
      hasPrev: safePage > 1,
    },
  };
}

export function computeSummaryMetrics_13(records) {
  const normalized = (Array.isArray(records) ? records : []).map(normalizeRecord_13);
  const byCategory = {};
  let activeCount = 0;
  let totalPriority = 0;

  for (const item of normalized) {
    if (item.active) activeCount += 1;
    totalPriority += item.priority;
    byCategory[item.category] = (byCategory[item.category] || 0) + 1;
  }

  return {
    total: normalized.length,
    active: activeCount,
    inactive: normalized.length - activeCount,
    averagePriority: normalized.length > 0 ? Number((totalPriority / normalized.length).toFixed(2)) : 0,
    byCategory,
  };
}

export function createBatchEnvelope_13(items, actorId = "system") {
  const validItems = [];
  const rejected = [];

  for (const item of Array.isArray(items) ? items : []) {
    const check = validateInput_13(item);
    if (check.valid) {
      validItems.push(normalizeRecord_13(item));
    } else {
      rejected.push({ item, reason: check.error });
    }
  }

  return {
    module: "notifications_v13",
    actorId,
    createdAt: new Date().toISOString(),
    acceptedCount: validItems.length,
    rejectedCount: rejected.length,
    accepted: validItems,
    rejected,
  };
}
