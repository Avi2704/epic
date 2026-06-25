import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { ContactBlock } from "@/components/site/ContactForm";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — EatEpic Holdings" },
      { name: "description", content: "Speak with the EatEpic team — vendor onboarding, customer enquiries, press, partnerships and investor relations." },
      { property: "og:title", content: "Contact — EatEpic Holdings" },
      { property: "og:description", content: "Speak with the EatEpic team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <PageHeader
          eyebrow="Contact"
          title="Speak with the EatEpic team."
          lead="A representative will respond within one business day."
          crumbs={[{ label: "Contact" }]}
        />
        <section className="border-b border-border">
          <div className="container-x py-20 md:py-28">
            <ContactBlock />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
