interface KpiSectionProps {
  className?: string;
}

const KpiItem = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center">
    <div className="text-4xl font-bold text-secondary-foreground" data-testid={`kpi-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      {value}
    </div>
    <div className="text-secondary-foreground/90 mt-1">{label}</div>
  </div>
);

export default function KpiSection({ className = "" }: KpiSectionProps) {
  return (
    <section className={`bg-secondary text-secondary-foreground py-10 ${className}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <KpiItem value="0" label="Ladders Climbed" />
          <KpiItem value="100%" label="Included" />
          <KpiItem value="Pro" label="Grade Quality" />
        </div>
      </div>
    </section>
  );
}