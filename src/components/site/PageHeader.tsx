import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type Crumb = { label: string; to?: string };

export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs = [],
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface-2/50">
      <div className="container-x pt-12 md:pt-20 pb-16 md:pb-24">
        <nav className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight className="size-3 opacity-60" />
              {c.to ? (
                <Link to={c.to} className="hover:text-accent transition-colors">{c.label}</Link>
              ) : (
                <span className="text-foreground/80">{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-12 md:mt-16 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow text-accent">— {eyebrow}</p>
            <h1 className="mt-6 text-ink">{title}</h1>
          </div>
          {lead && (
            <p className="lg:col-span-4 lede">
              {lead}
            </p>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}
