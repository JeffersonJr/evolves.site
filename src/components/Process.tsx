import { useI18n } from "@/contexts/I18nContext";

export function Process() {
  const { t } = useI18n();

  const steps = [
    {
      num: "01",
      title: t.process.s1Title.replace(/^01\.\s*/, ""),
      description: t.process.s1Desc,
      tag: t.process.s1Tag,
    },
    {
      num: "02",
      title: t.process.s2Title.replace(/^02\.\s*/, ""),
      description: t.process.s2Desc,
      tag: t.process.s2Tag,
    },
    {
      num: "03",
      title: t.process.s3Title.replace(/^03\.\s*/, ""),
      description: t.process.s3Desc,
      tag: t.process.s3Tag,
    },
    {
      num: "04",
      title: t.process.s4Title.replace(/^04\.\s*/, ""),
      description: t.process.s4Desc,
      tag: t.process.s4Tag,
    },
  ];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative border-t border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* Section Header */}
        <div className="max-w-lg">
          <div className="eyebrow">
            <span>{t.process.eyebrow}</span>
          </div>

          <h2 id="process-heading" className="section-heading mt-4">
            {t.process.title}
          </h2>
          <p className="mt-3 text-base text-muted-foreground sm:text-lg">
            {t.process.description}
          </p>
        </div>

        <ol className="border-t border-border">
          {steps.map((s) => (
            <li
              key={s.num}
              className="grid grid-cols-[3rem_1fr] gap-4 border-b border-border py-6"
            >
              <span className="text-2xl font-medium tabular-nums text-muted-foreground">
                {s.num}
              </span>
              <div>
                <p className="eyebrow">{s.tag}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {s.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
