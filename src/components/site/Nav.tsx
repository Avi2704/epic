import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown, Search } from "lucide-react";

const links = [
  { label: "About", to: "/about" },
  { label: "Our Businesses", to: "/businesses" },
  { label: "For Vendors", to: "/vendors" },
  { label: "For Customers", to: "/customers" },
  { label: "Governance", to: "/governance" },
  { label: "Careers", to: "/careers" },
  { label: "Newsroom", to: "/newsroom" },
] as const;


export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-border"
          : "bg-background border-b border-transparent"
      }`}
    >
      {/* Utility bar */}
      <div className="hidden md:block border-b border-border/70 bg-surface-2/60">
        <div className="container-x flex h-9 items-center justify-between text-xs text-muted-foreground">
          <span className="truncate">
            EatEpic Holdings · A neutral discovery platform connecting independent tiffin vendors and customers
          </span>
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/governance" className="hover:text-foreground">Investor Relations</Link>
            <Link to="/newsroom" className="hover:text-foreground">Press</Link>
            <Link to="/contact" className="hover:text-foreground">Contact</Link>
            <button className="inline-flex items-center gap-1 hover:text-foreground">
              EN <ChevronDown className="size-3" />
            </button>
          </div>
        </div>
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid place-items-center size-8 rounded-sm bg-primary text-primary-foreground font-display font-semibold text-sm">
            E
          </span>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold tracking-tight text-ink">
              EatEpic
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Holdings
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              activeOptions={{ exact: false }}
              activeProps={{ className: "text-ink" }}
              inactiveProps={{ className: "text-foreground/70 hover:text-foreground" }}
              className="text-sm font-medium transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            aria-label="Search"
            className="grid place-items-center size-9 rounded-sm border border-border text-foreground/70 hover:text-foreground"
          >
            <Search className="size-4" />
          </button>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary-soft transition-colors"
          >
            Contact Sales
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden grid place-items-center size-10 rounded-sm border border-border text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-x py-4 flex flex-col">
            {links.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm border-b border-border/60 last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center rounded-sm bg-primary text-primary-foreground px-4 py-3 text-sm font-medium"
            >
              Contact Sales
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
