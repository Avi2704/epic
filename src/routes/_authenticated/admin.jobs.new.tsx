import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { toast } from "sonner";
import { Loader2, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/jobs/new")({
  component: NewJobPage,
});

const schema = z.object({
  title: z.string().trim().min(2).max(160),
  department: z.string().trim().min(2).max(80),
  location: z.string().trim().min(2).max(120),
  employment_type: z.string().trim().min(2).max(40),
  experience_level: z.string().trim().max(60).optional().or(z.literal("")),
  salary_range: z.string().trim().max(80).optional().or(z.literal("")),
  description: z.string().trim().min(20).max(8000),
  responsibilities: z.string().trim().max(8000).optional().or(z.literal("")),
  requirements: z.string().trim().min(10).max(8000),
});

function NewJobPage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [isActive, setIsActive] = useState(true);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData(e.currentTarget);
      const parsed = schema.safeParse(Object.fromEntries(fd.entries()));
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
        return;
      }
      const v = parsed.data;
      const { data, error } = await supabase
        .from("jobs")
        .insert({
          title: v.title,
          department: v.department,
          location: v.location,
          employment_type: v.employment_type,
          experience_level: v.experience_level || null,
          salary_range: v.salary_range || null,
          description: v.description,
          responsibilities: v.responsibilities || null,
          requirements: v.requirements,
          is_active: isActive,
        })
        .select("id")
        .single();
      if (error) throw error;
      toast.success("Job posted. It is now live on the careers portal.");
      navigate({ to: "/careers/$jobId", params: { jobId: data!.id } });
    } catch (err: any) {
      toast.error(err?.message ?? "Could not publish the job.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <PageHeader
        eyebrow="EE · Careers · Administration"
        title="Post a new opening"
        lead="Publish a role to the public careers portal. Active postings appear immediately on /careers."
        crumbs={[
          { label: "Admin", to: "/admin" },
          { label: "New Job" },
        ]}
      />

      <section className="container-x py-16 md:py-20">
        <Link to="/admin" className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="size-3.5" /> Back to admin
        </Link>

        <form onSubmit={onSubmit} className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6 border border-border bg-surface p-6 md:p-10">
            <Section title="Role">
              <div className="grid md:grid-cols-2 gap-4">
                <Input name="title" label="Job title" required placeholder="Senior Operations Manager" />
                <Input name="department" label="Department" required placeholder="Operations" />
                <Input name="location" label="Location" required placeholder="Mumbai, IN · Hybrid" />
                <Select
                  name="employment_type"
                  label="Employment type"
                  required
                  options={["Full-time", "Part-time", "Contract", "Internship", "Temporary"]}
                />
                <Input name="experience_level" label="Experience level" placeholder="5–8 years" />
                <Input name="salary_range" label="Compensation (optional)" placeholder="₹18–28 LPA" />
              </div>
            </Section>

            <Section title="About the role">
              <Textarea
                name="description"
                rows={6}
                required
                placeholder="Describe the mission of the role, the team, and the impact this person will have."
              />
            </Section>

            <Section title="Responsibilities">
              <Textarea
                name="responsibilities"
                rows={6}
                placeholder={"• Lead vendor onboarding for the western India cluster\n• Own service-level metrics across 40+ kitchens\n• Partner with technology to deploy operational tooling"}
              />
            </Section>

            <Section title="Requirements">
              <Textarea
                name="requirements"
                rows={6}
                required
                placeholder={"• 5+ years in food / hospitality operations\n• Demonstrated P&L ownership\n• Excellent stakeholder management"}
              />
            </Section>
          </div>

          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 border border-border bg-surface p-6 md:p-8 space-y-6">
              <div>
                <p className="eyebrow">Publish</p>
                <h3 className="mt-2 font-display text-xl text-ink">Visibility</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Active postings appear instantly on the public careers portal via realtime sync.
                </p>
              </div>

              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="mt-1 size-4 accent-accent"
                />
                <span className="text-sm">
                  <span className="font-medium text-ink block">Publish immediately</span>
                  <span className="text-muted-foreground">Uncheck to save as a draft (inactive).</span>
                </span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium hover:bg-primary-soft disabled:opacity-60"
              >
                {saving && <Loader2 className="size-4 animate-spin" />}
                {isActive ? "Publish opening" : "Save as draft"}
              </button>

              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Postings can be edited or paused anytime from the Admin dashboard.
              </p>
            </div>
          </aside>
        </form>
      </section>
      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-lg text-ink border-l-2 border-accent pl-3 mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Input({
  name, label, required, placeholder,
}: { name: string; label: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">{label}</label>
      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
      />
    </div>
  );
}

function Select({
  name, label, required, options,
}: { name: string; label: string; required?: boolean; options: string[] }) {
  return (
    <div>
      <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">{label}</label>
      <select
        name={name}
        required={required}
        defaultValue={options[0]}
        className="w-full border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
      >
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Textarea({
  name, rows = 5, required, placeholder,
}: { name: string; rows?: number; required?: boolean; placeholder?: string }) {
  return (
    <textarea
      name={name}
      rows={rows}
      required={required}
      placeholder={placeholder}
      className="w-full border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-y leading-relaxed"
    />
  );
}
