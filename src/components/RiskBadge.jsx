const RISK_CONFIG = {
  LEVEL_1_NORMAL: {
    compact: "Advisory Level 1",
    detail: "LEVEL 1: NORMAL",
    full: "Level 1 — Normal Precautions",
    className: "bg-emerald-100 text-emerald-700",
    detailClass: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    dot: "bg-emerald-500",
  },
  LEVEL_2_CAUTION: {
    compact: "Advisory Level 2",
    detail: "LEVEL 2: CAUTION",
    full: "Level 2 — Exercise Caution",
    className: "bg-amber-100 text-amber-700",
    detailClass: "bg-amber-50 text-amber-700 border border-amber-200",
    dot: "bg-amber-500",
  },
  LEVEL_3_RECONSIDER: {
    compact: "Advisory Level 3",
    detail: "LEVEL 3: RECONSIDER",
    full: "Level 3 — Reconsider Travel",
    className: "bg-orange-100 text-orange-700",
    detailClass: "bg-orange-50 text-orange-700 border border-orange-200",
    dot: "bg-orange-500",
  },
  LEVEL_4_DO_NOT_TRAVEL: {
    compact: "Advisory Level 4",
    detail: "LEVEL 4: DO NOT TRAVEL",
    full: "Level 4 — Do Not Travel",
    className: "bg-red-100 text-red-700",
    detailClass: "bg-red-50 text-red-700 border border-red-200",
    dot: "bg-red-500",
  },
};

/**
 * variant:
 *   'compact'  — "GREEN LVL 1"  pill for trip cards
 *   'detail'   — "LEVEL 2: CAUTION" pill for detail page header
 *   'country'  — small inline pill for country cards
 *   'default'  — full description with dot
 */
export default function RiskBadge({ level, variant = "default" }) {
  const config = RISK_CONFIG[level] ?? {
    compact: level ?? "UNKNOWN",
    detail: level ?? "UNKNOWN",
    full: level ?? "Unknown",
    className: "bg-gray-100 text-gray-600",
    detailClass: "bg-gray-50 text-gray-600 border border-gray-200",
    dot: "bg-gray-400",
  };

  if (variant === "compact") {
    return (
      <span
        className={`inline-flex items-center text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider ${config.className}`}
      >
        {config.compact}
      </span>
    );
  }

  if (variant === "detail") {
    return (
      <span
        className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl tracking-wider ${config.detailClass}`}
      >
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${config.dot}`} />
        {config.detail}
      </span>
    );
  }

  if (variant === "country") {
    return (
      <span
        className={`inline-flex items-center text-[10px] font-bold px-2 py-0.5 rounded tracking-widest ${config.className}`}
      >
        {config.detail}
      </span>
    );
  }

  // default — full with dot
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${config.className}`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {config.full}
    </span>
  );
}
