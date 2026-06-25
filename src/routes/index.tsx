import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

import heroTiffin from "@/assets/hero-tiffin.jpg";
import avishkarKale from "@/assets/avishkar-kale.png.asset.json";
import mealThali from "@/assets/meal-thali.jpg";
import mealPaneer from "@/assets/meal-paneer.jpg";
import mealKhichdi from "@/assets/meal-khichdi.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EatEpic Holdings — Connecting India's independent tiffin economy" },
      {
        name: "description",
        content:
          "EatEpic Holdings operates a neutral discovery platform connecting verified independent tiffin vendors with customers across India.",
      },
      { property: "og:title", content: "EatEpic Holdings — A neutral discovery platform" },
      {
        property: "og:description",
        content:
          "A verified discovery platform between independent home-style tiffin vendors and the customers who want them.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <StatStrip />
        <Principles />
        <Businesses />
        <Chairperson />
        <CeoBiography />
        <Newsroom />
        <CTAStrip />
      </main>
      <Footer />
    </div>
  );
}

/* ───────── Hero — Aditya-Birla style full-bleed photographic ───────── */

function Hero() {
  return (
    <section className="relative w-full h-[88vh] min-h-[640px] overflow-hidden bg-ink">
      <img
        src={heroTiffin}
        alt="Independent tiffin kitchen craft"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark gradient for legibility */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/70"
      />
      {/* Red rule */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-accent z-10" />

      <div className="relative z-10 container-x h-full flex flex-col justify-between pt-28 pb-12 md:pb-16 text-white">
        {/* Top meta */}
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.32em] font-semibold opacity-90">
          <span>Est. 2024 · Mumbai · India</span>
          <span className="hidden md:inline">An Operating Group · Not a Marketplace</span>
        </div>

        {/* Centered headline block */}
        <div className="flex-1 flex items-center justify-center text-center">
          <div className="max-w-5xl">
            <h1 className="!font-display !font-extrabold uppercase tracking-[-0.02em] text-white text-[clamp(2.25rem,1rem+7vw,6rem)] leading-[1]">
              EatEpic Holdings
              <span className="block mt-3 md:mt-5">
                <span className="text-accent">|</span>{" "}
                <span className="text-white/95">Tiffin</span>
              </span>
            </h1>
            <p className="mt-8 md:mt-10 mx-auto max-w-2xl text-base md:text-lg text-white/85 leading-relaxed font-normal">
              A neutral, non-intermediated discovery network connecting
              India's verified independent tiffin kitchens with the customers
              who seek them.
            </p>
          </div>
        </div>

        {/* Bottom CTAs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-wrap gap-3">
            <Link
              to="/businesses"
              className="inline-flex items-center gap-3 bg-accent text-white px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-ink transition-colors"
            >
              Our Businesses <ArrowRight className="size-3.5" />
            </Link>
            <Link
              to="/vendors"
              className="inline-flex items-center gap-3 border border-white/40 text-white px-7 py-4 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-ink transition-colors"
            >
              List your kitchen
            </Link>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/70">
            N° 001 / 026 — Group Index
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Ticker (Aditya-Birla style segment marquee) ───────── */
function Marquee() {
  const words = ["Discovery", "Verification", "Trust", "Independence", "Neutrality", "Vendor-First", "Long-Horizon"];
  const line = [...words, ...words, ...words];
  return (
    <section className="bg-ink text-white overflow-hidden border-y border-ink">
      <div className="flex gap-10 py-5 whitespace-nowrap animate-[marquee_45s_linear_infinite]">
        {line.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-10 font-display font-bold uppercase tracking-[0.06em] text-xl md:text-2xl">
            {w}
            <span className="text-accent text-lg">●</span>
          </span>
        ))}
      </div>
    </section>
  );
}

/* ───────── Manifesto ───────── */
function Manifesto() {
  return (
    <section className="bg-background border-b border-border">
      <div className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-3">
            <p className="eyebrow text-accent">— Group Statement</p>
            <div className="caption mt-3 font-mono">§ 02</div>
          </div>
          <div className="md:col-span-9">
            <p className="font-display font-semibold text-ink leading-[1.12] tracking-[-0.02em] text-[clamp(1.5rem,1rem+2vw,2.75rem)] text-balance">
              India's home kitchens have fed generations with extraordinary craft.{" "}
              <span className="text-muted-foreground">
                We exist to give them modern trust infrastructure — without
                taking the customer, the price, or the dignity that belongs to them.
              </span>
            </p>
            <div className="mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-muted-foreground font-bold">
              <div className="w-10 h-px bg-accent" />
              EatEpic Charter · Article I
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



function StatStrip() {
  const stats = [
    { eyebrow: "Network", v: "10+", l: "Verified vendors" },
    { eyebrow: "Geography", v: "2", l: "Urban markets" },
    { eyebrow: "Introductions", v: "1K+", l: "Vendor matches" },
    { eyebrow: "Established", v: "2024", l: "Founding year" },
  ];
  return (
    <section className="border-b border-border bg-surface-2">
      <div className="container-x grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.eyebrow}
            className={`p-8 md:p-12 ${i < 3 ? "md:border-r border-border" : ""} ${i % 2 === 0 ? "border-r md:border-r" : ""} ${i < 2 ? "border-b md:border-b-0 border-border" : ""}`}
          >
            <div className="eyebrow text-accent mb-4">{s.eyebrow}</div>
            <div className="stat-num text-5xl md:text-7xl text-ink">{s.v}</div>
            <div className="mt-3 caption">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Founding Principles ───────── */

function Principles() {
  const items = [
    { n: "I", t: "Neutrality", b: "A level playing field for every independent operator. Discovery is governed by proximity, cuisine and reputation — never paid placement." },
    { n: "II", t: "Non-Intermediation", b: "We do not handle food, payments or delivery. Vendors retain ownership of every customer relationship and one hundred per cent of earnings." },
    { n: "III", t: "Integrity", b: "Identity verification, kitchen review and transparent reputation. Commercial responsibility rests with the independent vendor." },
  ];
  return (
    <section className="border-b border-border">
      <div className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-10 mb-20">
          <div className="md:col-span-4">
            <p className="eyebrow text-accent mb-5">— The Charter</p>
            <h2 className="text-ink">Three commitments that shape every decision.</h2>
          </div>
          <div className="md:col-span-7 md:col-start-6 flex items-end">
            <p className="lede">
              Our governance framework rests on principles owed to vendors,
              to customers, and to the structural neutrality of the platform itself —
              published in full, audited annually.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 md:gap-14 border-t border-border pt-14">
          {items.map((i) => (
            <div key={i.n} className="group">
              <div className="font-display text-7xl font-light text-accent/70 leading-none mb-6" style={{ fontVariationSettings: '"opsz" 144' }}>
                {i.n}
              </div>
              <h3 className="text-ink mb-4">{i.t}.</h3>
              <p className="text-muted-foreground leading-relaxed">{i.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Our Businesses ───────── */

function Businesses() {
  const rows = [
    {
      code: "EE-01",
      name: "EatEpic Discovery",
      body: "The consumer-facing discovery surface connecting customers to verified independent vendors in their neighborhood.",
      to: "/customers",
    },
    {
      code: "EE-02",
      name: "Vendor Network",
      body: "Onboarding, verification and listing infrastructure for independent home kitchens across six metropolitan regions.",
      to: "/vendors",
    },
    {
      code: "EE-03",
      name: "Trust Services",
      body: "The verification, reputation and mediation layer between the two sides of the marketplace.",
      to: "/governance",
    },
  ];
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-x py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-7">
            <p className="eyebrow text-accent mb-5">— Portfolio</p>
            <h2>The Group at a glance.</h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 flex md:items-end md:justify-end">
            <Link
              to="/businesses"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] border-b border-accent pb-1.5 hover:text-accent transition-colors"
            >
              All entities <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        <div>
          {rows.map((r, i) => (
            <Link
              to={r.to}
              key={r.code}
              className={`group grid md:grid-cols-12 items-baseline gap-6 py-10 md:py-14 border-t border-primary-foreground/15 hover:bg-primary-foreground/[0.04] transition-colors px-2 -mx-2 ${i === rows.length - 1 ? "border-b" : ""}`}
            >
              <div className="md:col-span-2 font-mono text-[11px] opacity-55 tracking-widest">{r.code}</div>
              <div className="md:col-span-4">
                <h3 className="text-primary-foreground group-hover:text-accent transition-colors">
                  {r.name}
                </h3>
              </div>
              <div className="md:col-span-5 text-primary-foreground/65 font-light leading-relaxed text-[15px]">
                {r.body}
              </div>
              <div className="md:col-span-1 md:text-right">
                <ArrowRight className="size-5 inline-block opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Chairperson Quote ───────── */

function Chairperson() {
  return (
    <section className="bg-background border-b border-border">
      <div className="container-x py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-4">
            <div className="relative">
              <img
                src={avishkarKale.url}
                alt="Avishkar Narendra Kale, Founder & Chief Executive"
                className="w-full aspect-[4/5] object-cover object-top ring-1 ring-border"
              />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-accent hidden md:block" />
            </div>
            <div className="mt-8">
              <div className="eyebrow text-accent mb-2">— From the Founder</div>
              <div className="font-display text-2xl text-ink leading-tight">
                Avishkar Narendra Kale
              </div>
              <div className="caption mt-1">
                Founder &amp; Chief Executive Officer<br />
                EatEpic Holdings Pvt. Ltd.
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <div className="font-display text-7xl text-accent leading-none mb-6" style={{ fontVariationSettings: '"opsz" 144' }}>
              &ldquo;
            </div>
            <blockquote className="text-3xl md:text-[2.5rem] leading-[1.2] text-ink text-balance">
              Our role is not to intermediate the transaction. It is to give
              India's independent kitchens the same trust signals, the same
              reach, and the same dignity that any other small business deserves.
            </blockquote>
            <div className="mt-10 flex items-center gap-4">
              <div className="w-10 h-px bg-accent" />
              <div className="text-xs uppercase tracking-[0.22em] text-muted-foreground font-semibold">
                Letter to stakeholders, 2026
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Newsroom ───────── */

function Newsroom() {
  const items = [
    { date: "12 Jun 2026", tag: "Network", title: "EatEpic crosses 200 verified vendors across six cities", img: mealThali },
    { date: "04 May 2026", tag: "Governance", title: "Group publishes its first Vendor Trust & Verification report", img: mealPaneer },
    { date: "21 Mar 2026", tag: "Coverage", title: "Discovery network expands to Hyderabad and Ahmedabad", img: mealKhichdi },
  ];
  return (
    <section className="border-b border-border">
      <div className="container-x py-24 md:py-32">
        <div className="flex justify-between items-end mb-14 border-b border-border pb-6">
          <div>
            <p className="eyebrow text-accent mb-4">— Newsroom</p>
            <h2 className="text-ink">Latest from the Group.</h2>
          </div>
          <Link
            to="/newsroom"
            className="text-[11px] font-semibold uppercase tracking-[0.22em] border-b border-accent pb-1.5 hover:text-accent transition-colors"
          >
            All briefings
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {items.map((n) => (
            <Link to="/newsroom" key={n.title} className="group block">
              <div className="overflow-hidden mb-6 ring-1 ring-border">
                <img
                  src={n.img}
                  alt=""
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-3">
                <span className="font-mono tracking-wider">{n.date}</span>
                <span className="font-semibold text-accent uppercase tracking-[0.2em]">{n.tag}</span>
              </div>
              <h3 className="text-ink group-hover:text-accent transition-colors text-xl leading-snug">
                {n.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── CTA strip ───────── */

function CTAStrip() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-x py-24 md:py-32 text-center">
        <p className="eyebrow text-accent mb-6">— Partnership</p>
        <h2 className="max-w-4xl mx-auto">
          Shape the future of{" "}
          <em className="not-italic text-accent" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1' }}>
            independent
          </em>{" "}
          food enterprise.
        </h2>
        <div className="mt-12 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/contact"
            className="px-10 py-4 bg-accent text-accent-foreground font-semibold uppercase tracking-[0.22em] text-[11px] hover:bg-primary-foreground hover:text-primary transition-colors"
          >
            Partner with us
          </Link>
          <Link
            to="/governance"
            className="px-10 py-4 border border-primary-foreground/30 font-semibold uppercase tracking-[0.22em] text-[11px] hover:bg-primary-foreground/10 transition-colors"
          >
            Investor Relations
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── CEO Biography ───────── */

function CeoBiography() {
  const focusAreas = [
    { n: "01", t: "Vendor sovereignty", b: "Architecting commercial structures that keep one hundred per cent of earnings and the customer relationship with the independent kitchen." },
    { n: "02", t: "Trust infrastructure", b: "Identity, kitchen review, and reputation systems engineered to institutional standards across six metropolitan markets." },
    { n: "03", t: "Long-horizon capital", b: "Building a patient, governance-led operating company — not a delivery aggregator, not a marketplace tax." },
  ];
  const milestones = [
    { y: "2024", t: "Founded EatEpic Holdings Pvt. Ltd. in Mumbai." },
    { y: "2025", t: "Onboarded first 100 verified independent kitchens." },
    { y: "2026", t: "Published the Group's inaugural Vendor Trust & Verification report." },
  ];

  return (
    <section className="bg-surface-2 border-b border-border">
      <div className="container-x py-24 md:py-36">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          {/* Left rail — identity */}
          <div className="md:col-span-4">
            <p className="eyebrow text-accent mb-5">— Office of the Chief Executive</p>
            <h2 className="text-ink">
              <em className="not-italic" style={{ fontVariationSettings: '"opsz" 144, "SOFT" 100, "WONK" 1' }}>
                Avishkar
              </em>
              <br />
              Narendra Kale.
            </h2>
            <div className="caption mt-5 font-semibold uppercase tracking-[0.18em] text-ink/70">
              Founder &amp; Chief Executive Officer
            </div>

            <div className="mt-10 border-t border-border pt-8 space-y-5">
              <Datum label="Based" value="Mumbai, Maharashtra" />
              <Datum label="Mandate" value="Group strategy, governance, vendor sovereignty" />
              <Datum label="Tenure" value="Founding, 2024 — present" />
            </div>

            <div className="mt-10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Write to the Office <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Right rail — biography */}
          <div className="md:col-span-7 md:col-start-6 space-y-12">
            <div>
              <p className="eyebrow text-accent mb-4">— Biography</p>
              <p className="text-xl md:text-2xl text-ink leading-relaxed font-light text-balance">
                Avishkar founded EatEpic Holdings with a single conviction:
                that India's home kitchens deserve modern trust infrastructure
                without surrendering ownership of their craft, their customers,
                or their earnings.
              </p>
              <p className="mt-6 text-muted-foreground leading-relaxed text-[15px]">
                A first-generation operator, he has spent his career at the
                intersection of small-business commerce and consumer technology.
                Under his leadership, the Group has formalised the operating
                model for independent tiffin enterprise — pairing rigorous
                verification with a deliberate refusal to intermediate the
                transaction. He chairs the Group's executive committee and
                serves as the public custodian of its Charter.
              </p>
            </div>

            {/* Focus areas */}
            <div>
              <p className="eyebrow text-accent mb-6">— Focus areas</p>
              <div className="grid sm:grid-cols-3 gap-8 border-t border-border pt-8">
                {focusAreas.map((f) => (
                  <div key={f.n}>
                    <div className="font-mono text-[11px] text-accent tracking-widest mb-3">{f.n}</div>
                    <h3 className="text-ink mb-3 text-lg">{f.t}.</h3>
                    <p className="caption leading-relaxed">{f.b}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Milestones */}
            <div>
              <p className="eyebrow text-accent mb-6">— Selected milestones</p>
              <dl className="border-t border-border">
                {milestones.map((m) => (
                  <div key={m.y} className="grid grid-cols-12 gap-6 py-5 border-b border-border items-baseline">
                    <dt className="col-span-3 md:col-span-2 font-mono text-sm text-accent tabular">{m.y}</dt>
                    <dd className="col-span-9 md:col-span-10 text-ink/85 leading-relaxed text-[15px]">{m.t}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Datum({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="eyebrow text-accent mb-1.5">{label}</div>
      <div className="text-sm text-ink leading-snug">{value}</div>
    </div>
  );
}

