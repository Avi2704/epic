import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/businesses")({
  head: () => ({
    meta: [
      { title: "Our Businesses — EatEpic Holdings" },
      { name: "description", content: "Three closely related businesses powering EatEpic's discovery platform: Discovery, Vendor Network, and Trust Services." },
      { property: "og:title", content: "Our Businesses — EatEpic Holdings" },
      { property: "og:description", content: "Discovery, Vendor Network, Trust Services — one discovery thesis." },
    ],
  }),
  component: Businesses,
});

function Businesses() {
  const verticals = [
    {
      code: "EE-01",
      name: "EatEpic Discovery",
      desc: "The consumer-facing surface where customers find verified independent vendors in their neighborhood.",
      points: ["Hyperlocal search", "Cuisine & dietary filters", "Independent customer reviews", "Direct vendor communication"],
      to: "/customers",
    },
    {
      code: "EE-02",
      name: "EatEpic Vendor Network",
      desc: "Onboarding, verification and listing infrastructure for independent tiffin vendors and home kitchens.",
      points: ["Identity verification", "Kitchen review", "Vendor-owned brand", "Zero commission on orders"],
      to: "/vendors",
    },
    {
      code: "EE-03",
      name: "EatEpic Trust Services",
      desc: "The verification, reputation and mediation layer that sits between the two sides of the marketplace.",
      points: ["Government-ID checks", "Documented kitchen reviews", "Live ratings system", "Independent dispute mediation"],
      to: "/governance",
    },
  ];

  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Our Businesses"
          title="Three businesses. One discovery thesis."
          lead="EatEpic Holdings operates three closely related businesses, each playing a distinct, narrow role in the introduction between an independent vendor and a nearby customer."
          crumbs={[{ label: "Our Businesses" }]}
        />

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28 grid gap-px bg-border border border-border">
            {verticals.map((v) => (
              <article key={v.code} className="bg-background p-8 md:p-12 grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4">
                  <span className="eyebrow text-accent">{v.code}</span>
                  <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink">{v.name}</h2>
                  <Link to={v.to} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-accent pb-0.5">
                    Learn more <ArrowUpRight className="size-4" />
                  </Link>
                </div>
                <div className="lg:col-span-8">
                  <p className="text-foreground/85 leading-relaxed text-lg">{v.desc}</p>
                  <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                    {v.points.map((p) => (
                      <li key={p} className="pt-3 border-t border-border text-foreground/80">
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-border bg-surface-2/40">
          <div className="container-x py-20 md:py-28">
            <p className="eyebrow">Coverage</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance max-w-3xl">
              Live in six cities, expanding to twelve through 2026.
            </h2>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-border border border-border">
              {["Pune", "Mumbai", "Bangalore", "Hyderabad", "Ahmedabad", "Delhi NCR"].map((c) => (
                <div key={c} className="bg-background p-6">
                  <div className="font-display text-lg text-ink">{c}</div>
                  <div className="mt-1 text-xs text-muted-foreground uppercase tracking-[0.12em]">Live</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
