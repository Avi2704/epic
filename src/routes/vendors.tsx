import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import kitchenPartner from "@/assets/kitchen-partner.jpg";

export const Route = createFileRoute("/vendors")({
  head: () => ({
    meta: [
      { title: "For Vendors — EatEpic Holdings" },
      { name: "description", content: "List your independent tiffin kitchen on EatEpic. Zero commission, vendor-owned brand, verified listings." },
      { property: "og:title", content: "For Vendors — EatEpic Holdings" },
      { property: "og:description", content: "Reach the customers in your neighborhood. Keep what you earn." },
    ],
  }),
  component: Vendors,
});

function Vendors() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="For Vendors"
          title="Reach the customers in your neighborhood. Keep what you earn."
          lead="EatEpic places verified independent tiffin vendors in front of nearby customers — without commissions on orders and without interfering in the customer relationship."
          crumbs={[{ label: "For Vendors" }]}
        />

        <section className="border-b border-border bg-primary text-primary-foreground">
          <div className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <figure>
                <div className="aspect-[4/5] overflow-hidden ring-1 ring-primary-foreground/15">
                  <img src={kitchenPartner} alt="Independent tiffin vendor" className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-3 text-xs text-primary-foreground/60">
                  Sunita Patil · Independent vendor · Listed 2024
                </figcaption>
              </figure>
            </div>
            <div className="lg:col-span-7 lg:pl-10">
              <p className="eyebrow text-primary-foreground/70">Why EatEpic</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-balance">
                A platform that respects the kitchen.
              </h2>
              <div className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
                {[
                  { t: "Zero commission", b: "We do not take a percentage of any order. Vendors keep 100% of their earnings." },
                  { t: "Vendor-owned brand", b: "Your kitchen, your menu, your customers, your reputation." },
                  { t: "Verified listings", b: "Every vendor is identity- and kitchen-verified before going live." },
                  { t: "Cancel anytime", b: "Listing is a simple monthly subscription with no long-term lock-in." },
                ].map((i) => (
                  <div key={i.t} className="pt-5 border-t border-primary-foreground/15">
                    <h4 className="font-display text-base">{i.t}</h4>
                    <p className="mt-1.5 text-primary-foreground/70 leading-relaxed">{i.b}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="mt-10 inline-flex items-center gap-2 rounded-sm bg-primary-foreground text-primary px-6 py-3.5 text-sm font-medium hover:bg-primary-foreground/90 transition-colors"
              >
                Begin onboarding <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <p className="eyebrow">Onboarding Process</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink">
              From application to listed in under ten days.
            </h2>
            <div className="mt-12 grid md:grid-cols-4 gap-px bg-border border border-border">
              {[
                { n: "01", t: "Apply", b: "Submit your profile, menu, pricing and delivery zone." },
                { n: "02", t: "Verify", b: "We complete identity verification and a documented kitchen review." },
                { n: "03", t: "List", b: "Your kitchen goes live with your own branded vendor profile." },
                { n: "04", t: "Serve", b: "Customers contact you directly. You cook, deliver and are paid in full." },
              ].map((s) => (
                <div key={s.n} className="bg-background p-7">
                  <div className="font-display text-sm text-accent">{s.n}</div>
                  <h3 className="mt-4 font-display text-xl text-ink">{s.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.b}</p>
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
