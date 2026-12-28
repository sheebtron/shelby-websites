export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="section-header">
      <h2>/ {title}</h2>
      <span className="header-line" />
    </div>
  );
}
