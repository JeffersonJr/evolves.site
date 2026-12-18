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
    <section className="mt-12 border-t border-border pt-6">
      <h2 className="section-heading mb-4">{title}</h2>
      <ul className="divide-y divide-border">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={localizeHref("pt", link.href)}
              className="action-link py-3"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
