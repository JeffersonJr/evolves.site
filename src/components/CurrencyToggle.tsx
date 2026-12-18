import { useRegion, type Region } from "@/contexts/RegionContext";

const OPTIONS: { value: Region; flag: string; label: string }[] = [
  { value: "BRL", flag: "🇧🇷", label: "R$" },
  { value: "EUR", flag: "🇪🇺", label: "€" },
  { value: "USD", flag: "🌐", label: "$" },
];

export function CurrencyToggle({ className = "" }: { className?: string }) {
  const { region, setRegion } = useRegion();

  return (
    <div
      role="group"
      aria-label="Select currency region"
      className={`inline-flex items-center rounded-lg border border-border bg-surface p-1 text-xs font-mono ${className}`}
    >
      {OPTIONS.map((opt) => {
        const active = region === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRegion(opt.value)}
            aria-pressed={active}
            className={`flex items-center gap-1.5 min-h-11 rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span aria-hidden="true">{opt.flag}</span>
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
