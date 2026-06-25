import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import type { ComponentType, InputHTMLAttributes, ReactNode } from "react";

export function ContactBlock() {
  return (
    <div className="grid lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">Get in touch</p>
        <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight text-ink text-balance">
          Speak with the EatEpic team.
        </h2>
        <p className="mt-5 text-muted-foreground max-w-md">
          For vendor onboarding, customer enquiries, press, or partnership
          opportunities, please complete the form. A representative will
          respond within one business day.
        </p>

        <dl className="mt-10 space-y-5 text-sm">
          <ContactRow icon={Mail} label="General">hello@eatepic.com</ContactRow>
          <ContactRow icon={Phone} label="Telephone">+91 00000 00000</ContactRow>
          <ContactRow icon={MapPin} label="Registered office">
            EatEpic Holdings Pvt. Ltd.<br />Koregaon Park, Pune, MH 411001
          </ContactRow>
        </dl>
      </div>

      <form
        className="lg:col-span-7 bg-surface border border-border p-6 md:p-10"
        onSubmit={(e) => {
          e.preventDefault();
          const f = e.currentTarget as HTMLFormElement;
          const d = new FormData(f);
          const subject = encodeURIComponent(
            `EatEpic enquiry — ${d.get("role") || "general"} — ${d.get("name") || "website"}`,
          );
          const body = encodeURIComponent(
            `Name: ${d.get("name") || ""}\nOrganisation: ${d.get("org") || ""}\nEmail: ${d.get("email") || ""}\nEnquiry type: ${d.get("role") || ""}\n\n${d.get("message") || ""}`,
          );
          window.location.href = `mailto:hello@eatepic.com?subject=${subject}&body=${body}`;
        }}
      >
        <div className="grid sm:grid-cols-2 gap-5">
          <Field label="Full name" name="name" placeholder="Jane Doe" required />
          <Field label="Organisation (optional)" name="org" placeholder="Acme Pvt. Ltd." />
          <Field label="Work email" type="email" name="email" placeholder="jane@example.com" required />
          <div>
            <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              Enquiry type
            </label>
            <select
              name="role"
              defaultValue="customer"
              className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="customer">Customer enquiry</option>
              <option value="vendor">Vendor onboarding</option>
              <option value="press">Press</option>
              <option value="partnership">Partnership</option>
              <option value="investor">Investor relations</option>
            </select>
          </div>
        </div>
        <div className="mt-5">
          <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
            Message
          </label>
          <textarea
            name="message"
            rows={5}
            placeholder="How can we help?"
            className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-muted-foreground max-w-md">
            By submitting this form you agree to EatEpic processing the
            information above for the purpose of responding to your enquiry.
          </p>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium hover:bg-primary-soft transition-colors"
          >
            Submit enquiry <ArrowRight className="size-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4 pt-5 border-t border-border first:border-0 first:pt-0">
      <span className="grid place-items-center size-9 rounded-sm border border-border text-foreground shrink-0">
        <Icon className="size-4" />
      </span>
      <div>
        <dt className="eyebrow">{label}</dt>
        <dd className="mt-1 text-sm text-ink leading-relaxed">{children}</dd>
      </div>
    </div>
  );
}

function Field({
  label,
  ...rest
}: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </label>
      <input
        {...rest}
        className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
