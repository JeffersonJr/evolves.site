import { localizeHref } from "@/lib/i18n-urls";

export function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  if (!links.length) return null;
  return (
    <section className="mt-12 rounded-xl bg-card border border-border p-6 dark:bg-surface sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight mb-4">{title}</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={localizeHref("pt", link.href)}
              className="text-action underline underline-offset-4 hover:decoration-2"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
