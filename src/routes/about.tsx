import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import kitchenPartner from "@/assets/kitchen-partner.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EatEpic Holdings — Our story, mission and leadership" },
      { name: "description", content: "EatEpic Holdings is a neutral discovery platform connecting independent tiffin vendors with customers across India." },
      { property: "og:title", content: "About EatEpic Holdings" },
      { property: "og:description", content: "Our story, mission, values and leadership." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="About the Group"
          title="A neutral institution for India's home-kitchen economy."
          lead="EatEpic Holdings was established in 2024 to give India's independent tiffin vendors the trust infrastructure, reach and dignity that any small business deserves — without ever owning the transaction."
          crumbs={[{ label: "About" }]}
        />

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Our Story</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance">
                Founded on a quiet observation.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-foreground/85 leading-relaxed">
              <p>
                India is fed, in large part, by independent home kitchens
                operating without infrastructure — no listings, no verified
                identity, no continuous reputation, no ability to be discovered
                beyond word-of-mouth.
              </p>
              <p>
                EatEpic was founded on the conviction that this informal
                economy does not need to be replaced or aggregated — it needs
                to be made discoverable, verifiable and trusted. Our role is
                structural, never transactional.
              </p>
              <p>
                We do not prepare, sell, or deliver food. We operate the
                neutral discovery surface, the verification layer, and the
                trust services that allow the customer and the vendor to
                transact directly.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface-2/40">
          <div className="container-x py-20 md:py-28">
            <div className="grid lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow">Mission &amp; Values</p>
                <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance">
                  What we believe.
                </h2>
              </div>
            </div>
            <div className="mt-12 grid md:grid-cols-3 gap-px bg-border border border-border">
              {[
                { t: "Neutrality", b: "We never promote vendors through paid placement. Discovery is governed by proximity, cuisine and reputation alone." },
                { t: "Non-intermediation", b: "We do not handle payments, food, or delivery. Vendors retain ownership of every customer relationship." },
                { t: "Stewardship", b: "We exist to serve a network of small home businesses. Their long-term reputation is our long-term reputation." },
              ].map((v) => (
                <div key={v.t} className="bg-background p-8">
                  <h3 className="font-display text-xl text-ink">{v.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{v.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <p className="eyebrow">Leadership</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink">
              The team behind the Group.
            </h2>
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
              {[
                { name: "Founder & Chairperson", role: "Strategy, governance, network" },
                { name: "Chief Operating Officer", role: "Vendor operations, verification" },
                { name: "Chief Trust Officer", role: "Identity, kitchen review, mediation" },
                { name: "Head of Networks", role: "City expansion, partnerships" },
              ].map((p) => (
                <article key={p.name} className="bg-background p-7">
                  <div className="aspect-square bg-surface-2 ring-1 ring-border overflow-hidden">
                    <img src={kitchenPartner} alt="" className="w-full h-full object-cover grayscale" />
                  </div>
                  <h3 className="mt-5 font-display text-base text-ink">{p.name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground uppercase tracking-[0.12em]">{p.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
