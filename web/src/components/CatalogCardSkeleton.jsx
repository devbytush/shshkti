/**
 * Skeleton placeholder sized to Playwright-measured CatalogCard dimensions:
 * - /schemes: desktop 347px (title 28px, meta 99px, footer 51px), mobile 547px (title 38px, meta 222px, footer 87px)
 * - /scholarships (showStages): desktop 383px, mobile 634px (adds stage-pill row)
 */
export default function CatalogCardSkeleton({ showStages = false }) {
  return (
    <div
      className={`sh-skeleton-card ${
        showStages ? 'min-h-[620px] md:min-h-[383px]' : 'min-h-[536px] md:min-h-[347px]'
      }`}
      aria-hidden="true"
    >
      {/* Top row: pills + title + bookmark */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <div className="sh-skeleton-bar h-6 w-24 rounded-full" />
            <div className="sh-skeleton-bar h-6 w-20 rounded-full" />
            <div className="sh-skeleton-bar h-6 w-16 rounded-full" />
          </div>
          <div className="sh-skeleton-bar h-[38px] md:h-[28px] w-3/4" />
          <div className="sh-skeleton-bar h-4 w-48" />
        </div>
        <div className="sh-skeleton-bar w-11 h-11 rounded-[12px] shrink-0" />
      </div>

      {/* Description */}
      <div className="space-y-2">
        <div className="sh-skeleton-bar h-4 w-full" />
        <div className="sh-skeleton-bar h-4 w-5/6" />
      </div>

      {/* Optional stage pills (Scholarships page) */}
      {showStages && (
        <div className="flex flex-wrap gap-1.5">
          <div className="sh-skeleton-bar h-6 w-24 rounded-full" />
          <div className="sh-skeleton-bar h-6 w-28 rounded-full" />
          <div className="sh-skeleton-bar h-6 w-20 rounded-full" />
        </div>
      )}

      {/* Meta box (measured: 222px mobile / 99px desktop) */}
      <div className="sh-skeleton-bar h-[222px] sm:h-[99px] w-full rounded-[14px]" />

      {/* Action footer (measured: 87px mobile / 51px desktop) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 mt-auto border-t border-[var(--line)]/70 min-h-[87px] sm:min-h-[51px]">
        <div className="sh-skeleton-bar h-5 w-28" />
        <div className="flex gap-2">
          <div className="sh-skeleton-bar h-[44px] sm:h-[40px] w-28 rounded-full" />
          <div className="sh-skeleton-bar h-[44px] sm:h-[40px] w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}
