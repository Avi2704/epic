import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/governance")({
  head: () => ({
    meta: [
      { title: "Governance & Trust — EatEpic Holdings" },
      { name: "description", content: "Identity verification, kitchen review, continuous reputation and independent fulfilment. EatEpic's governance framework." },
      { property: "og:title", content: "Governance & Trust — EatEpic Holdings" },
      { property: "og:description", content: "A clear separation of roles, by design." },
    ],
  }),
  component: Governance,
});

function Governance() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Governance & Trust"
          title="A clear separation of roles, by design."
          lead="EatEpic's structure deliberately limits our role to discovery, verification and dispute mediation. Commercial responsibility rests with the independent vendor."
          crumbs={[{ label: "Governance" }]}
        />

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <p className="eyebrow">Trust Framework</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance max-w-3xl">
              Four controls that govern every vendor on the network.
            </h2>
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border">
              {[
                { t: "Identity verification", b: "Government-issued ID and address proof for every onboarded vendor." },
                { t: "Kitchen review", b: "Documented review of preparation environment before a vendor goes live." },
                { t: "Continuous reputation", b: "Live customer ratings and a transparent complaints process." },
                { t: "Independent fulfilment", b: "EatEpic does not handle food, payments or delivery on behalf of vendors." },
              ].map((i) => (
                <div key={i.t} className="bg-background p-7">
                  <h3 className="font-display text-lg text-ink">{i.t}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{i.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-surface-2/40">
          <div className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Policies</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink">
                Public documents.
              </h2>
              <p className="mt-5 text-muted-foreground max-w-md">
                The following documents govern the operation of the EatEpic
                platform and the relationship between the Group, its vendors
                and its customers.
              </p>
            </div>
            <ul className="lg:col-span-7 divide-y divide-border border-y border-border">
              {[
                "Vendor Code of Conduct",
                "Customer Terms of Use",
                "Privacy Notice",
                "Cookie Policy",
                "Dispute Mediation Framework",
                "Anti-Discrimination Policy",
                "Sustainability Statement",
              ].map((p) => (
                <li key={p} className="flex items-center justify-between py-5">
                  <span className="text-foreground/85">{p}</span>
                  <span className="text-xs text-muted-foreground uppercase tracking-[0.12em]">PDF · 2026</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <p className="eyebrow">Investor Relations</p>
            <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance max-w-3xl">
              EatEpic Holdings is a privately held company.
            </h2>
            <p className="mt-5 text-muted-foreground max-w-2xl">
              For information on the Group's capital structure, governance
              charter or institutional partnerships, please contact our
              Investor Relations team via the contact page.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
