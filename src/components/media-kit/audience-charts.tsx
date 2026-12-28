import type { Share } from "@/data/media-kit";

export function BarList({ rows }: { rows: Share[] }) {
  return rows.map(([label, value]) => (
    <div className="bar-row" key={label}>
      <div className="bar-head">
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="bar-track" aria-hidden="true">
        <div className="bar-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  ));
}

export function GenderChart({ rows }: { rows: Share[] }) {
  const split = rows[0][1];
  return (
    <>
      <div
        className="gender-pie"
        role="img"
        aria-label={rows.map(([label, value]) => `${label}: ${value}%`).join(", ")}
        style={{ background: `conic-gradient(#9672d2 0 ${split}%, #d9caef ${split}% 100%)` }}
      />
      <BarList rows={rows} />
    </>
  );
}
