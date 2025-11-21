import Link from "next/link";

type SeoLinksProps = {
  title?: string;
  links: { href: string; label: string }[];
};

export const SeoLinks = ({ title = "Related links", links }: SeoLinksProps) => {
  if (!links.length) return null;

  return (
    <section className="mt-12 border-t border-border/40 pt-6">
      <h2 className="text-lg font-semibold tracking-wide uppercase text-[var(--muted-foreground)]">
        {title}
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium border border-border/60 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default SeoLinks;

