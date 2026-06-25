import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import mealThali from "@/assets/meal-thali.jpg";
import mealPaneer from "@/assets/meal-paneer.jpg";
import mealKhichdi from "@/assets/meal-khichdi.jpg";

export const Route = createFileRoute("/newsroom")({
  head: () => ({
    meta: [
      { title: "Newsroom — EatEpic Holdings" },
      { name: "description", content: "Press releases, network milestones and announcements from EatEpic Holdings." },
      { property: "og:title", content: "Newsroom — EatEpic Holdings" },
      { property: "og:description", content: "Latest announcements from the Group." },
    ],
  }),
  component: Newsroom,
});

const items = [
  { date: "12 Jun 2026", tag: "Network", title: "EatEpic crosses 200 verified vendors across six cities", img: mealThali, body: "The Group's discovery network has crossed a network milestone of 200 fully verified, independent tiffin vendors across Pune, Mumbai, Bangalore, Hyderabad, Ahmedabad and Delhi NCR." },
  { date: "04 May 2026", tag: "Governance", title: "Group publishes its first Vendor Trust & Verification report", img: mealPaneer, body: "EatEpic Holdings has published its inaugural transparency report covering vendor identity verification, kitchen review outcomes and dispute mediation across the 2025–26 financial year." },
  { date: "21 Mar 2026", tag: "Coverage", title: "Discovery network expands to Hyderabad and Ahmedabad", img: mealKhichdi, body: "The platform is now live in two additional metropolitan regions, bringing the total served cities to six. New vendor onboarding is now open in both regions." },
  { date: "08 Feb 2026", tag: "Network", title: "EatEpic introduces hyperlocal dietary filtering", img: mealThali, body: "Customers can now refine vendor discovery by Jain, Satvik, diabetic-friendly and millet-forward menus, surfacing only nearby vendors with verified dietary specialisation." },
];

function Newsroom() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Newsroom"
          title="Announcements from the Group."
          lead="Press releases, network milestones and announcements from EatEpic Holdings. Media enquiries are handled by the Group's communications office."
          crumbs={[{ label: "Newsroom" }]}
        />

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <div className="grid gap-px bg-border border border-border">
              {items.map((n) => (
                <article key={n.title} className="bg-background p-7 md:p-10 grid lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-3 flex lg:flex-col gap-3 lg:gap-2 items-baseline">
                    <span className="text-sm font-medium text-ink">{n.date}</span>
                    <span className="eyebrow text-accent">{n.tag}</span>
                  </div>
                  <div className="lg:col-span-6">
                    <h2 className="font-display text-2xl md:text-3xl tracking-tight text-ink leading-snug">
                      {n.title}
                    </h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">{n.body}</p>
                    <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink border-b border-accent pb-0.5">
                      Press enquiry <ArrowRight className="size-4" />
                    </Link>
                  </div>
                  <figure className="lg:col-span-3">
                    <div className="aspect-[4/3] overflow-hidden ring-1 ring-border">
                      <img src={n.img} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  </figure>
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
