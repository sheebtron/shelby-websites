const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export const formatCompact = (value: number) => compact.format(value);

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** "2026-12-27" -> "Dec 27, 2026" */
export const formatDate = (isoDate: string) => day.format(new Date(`${isoDate}T12:00:00Z`));
