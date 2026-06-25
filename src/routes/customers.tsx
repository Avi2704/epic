import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import mealThali from "@/assets/meal-thali.jpg";
import mealPaneer from "@/assets/meal-paneer.jpg";
import mealKhichdi from "@/assets/meal-khichdi.jpg";

export const Route = createFileRoute("/customers")({
  head: () => ({
    meta: [
      { title: "For Customers — EatEpic Holdings" },
      { name: "description", content: "Discover verified independent tiffin vendors in your neighborhood. Direct relationships, transparent pricing." },
      { property: "og:title", content: "For Customers — EatEpic Holdings" },
      { property: "og:description", content: "Home-style meals, sourced from your neighborhood." },
    ],
  }),
  component: Customers,
});

function Customers() {
  const meals = [
    { img: mealThali, name: "Traditional Gujarati Thali", chef: "Meera's Kitchen, Pune" },
    { img: mealPaneer, name: "Paneer Butter Masala", chef: "Anjali's Tiffin, Mumbai" },
    { img: mealKhichdi, name: "Millet Vegetable Khichdi", chef: "Soulful Bowls, Bangalore" },
  ];
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="For Customers"
          title="Home-style meals, sourced from your neighborhood."
          lead="Discover verified tiffin vendors near you. Review their menus, pricing and ratings. Engage them directly — no subscriptions, no intermediary fees from us."
          crumbs={[{ label: "For Customers" }]}
        />

        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">What you get</p>
              <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance">
                A trusted way to find the home kitchen down the road.
              </h2>
              <ul className="mt-8 space-y-3 text-sm">
                {[
                  "Identity- and kitchen-verified vendors",
                  "Transparent vendor-set pricing",
                  "Direct vendor communication",
                  "Independent customer reviews",
                  "Hyperlocal — only nearby vendors are shown",
                  "No platform fees passed on to you",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-3 pt-3 border-t border-border first:border-0 first:pt-0">
                    <Check className="size-4 mt-0.5 text-accent shrink-0" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 inline-flex items-center gap-2 rounded-sm bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium hover:bg-primary-soft transition-colors"
              >
                Find a vendor near you <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              <figure className="col-span-12 md:col-span-8">
                <div className="aspect-[16/10] overflow-hidden ring-1 ring-border">
                  <img src={meals[0].img} alt={meals[0].name} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-2 text-xs text-muted-foreground flex justify-between">
                  <span>{meals[0].name}</span><span>{meals[0].chef}</span>
                </figcaption>
              </figure>
              {meals.slice(1).map((m) => (
                <figure key={m.name} className="col-span-6 md:col-span-4">
                  <div className="aspect-square overflow-hidden ring-1 ring-border">
                    <img src={m.img} alt={m.name} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <figcaption className="mt-2 text-xs text-muted-foreground">
                    <div>{m.name}</div>
                    <div>{m.chef}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
