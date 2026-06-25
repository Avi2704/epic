import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Youtube } from "lucide-react";

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Group",
    links: [
      { label: "About EatEpic", to: "/about" },
      { label: "Leadership", to: "/about" },
      { label: "Our Businesses", to: "/businesses" },
      { label: "Newsroom", to: "/newsroom" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "For Customers", to: "/customers" },
      { label: "For Vendors", to: "/vendors" },
      { label: "How it works", to: "/businesses" },
      { label: "Coverage", to: "/businesses" },
    ],
  },
  {
    title: "Governance",
    links: [
      { label: "Trust & Verification", to: "/governance" },
      { label: "Investor Relations", to: "/governance" },
      { label: "Policies", to: "/governance" },
      { label: "Sustainability", to: "/governance" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact Sales", to: "/contact" },
      { label: "Vendor onboarding", to: "/vendors" },
      { label: "Press enquiries", to: "/newsroom" },
      { label: "Careers", to: "/about" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="container-x py-16 grid gap-12 lg:grid-cols-[1.4fr_2.6fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid place-items-center size-8 rounded-sm bg-primary-foreground text-primary font-display font-semibold text-sm">
              E
            </span>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold tracking-tight">EatEpic</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-primary-foreground/60">
                Holdings
              </div>
            </div>
          </Link>
          <p className="mt-5 text-sm text-primary-foreground/70 leading-relaxed max-w-sm">
            EatEpic Holdings operates a neutral discovery platform that
            connects independent tiffin vendors with customers in their
            neighborhood. The Group does not prepare, sell, or deliver food.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="grid place-items-center size-9 rounded-sm border border-primary-foreground/20 hover:bg-primary-foreground hover:text-primary transition-colors"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {columns.map((c) => (
            <div key={c.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/60 mb-4">
                {c.title}
              </h4>
              <ul className="space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-primary-foreground/85 hover:text-primary-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="container-x py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-primary-foreground/65">
          <p>© {new Date().getFullYear()} EatEpic Holdings Pvt. Ltd. CIN: U74999MH2024PTC000000. All rights reserved.</p>
          <p className="md:text-right max-w-2xl">
            All meals are prepared and sold by independent vendors. EatEpic acts solely as a discovery and
            introduction platform and is not responsible for food preparation, fulfilment, or delivery.
          </p>
        </div>
      </div>
    </footer>
  );
}
