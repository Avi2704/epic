import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { toast } from "sonner";
import { Loader2, CheckCircle2, MapPin, Briefcase, Clock, ArrowLeft } from "lucide-react";

type JobDetail = {
  id: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  experience_level: string | null;
  description: string;
  requirements: string;
  responsibilities: string | null;
  salary_range: string | null;
};

const jobQuery = (jobId: string) =>
  queryOptions({
    queryKey: ["job", jobId],
    queryFn: async (): Promise<JobDetail | null> => {
      const { data, error } = await supabase
        .from("jobs")
        .select("id, title, department, location, employment_type, experience_level, description, requirements, responsibilities, salary_range")
        .eq("id", jobId)
        .eq("is_active", true)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

export const Route = createFileRoute("/careers/$jobId")({
  head: ({ loaderData }: { loaderData?: JobDetail }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — EatEpic Careers` : "Careers — EatEpic Holdings" },
      { name: "description", content: loaderData?.description?.slice(0, 160) ?? "Open role at EatEpic Holdings." },
    ],
  }),

  loader: async ({ context, params }) => {
    const job = await context.queryClient.ensureQueryData(jobQuery(params.jobId));
    if (!job) throw notFound();
    return job;
  },
  component: JobDetailPage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-8 text-sm text-muted-foreground">{error.message}</div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-8">
      <div className="text-center">
        <h1 className="font-display text-3xl text-ink">Position no longer available</h1>
        <Link to="/careers" className="mt-4 inline-block text-accent hover:underline">View all openings</Link>
      </div>
    </div>
  ),
});

const formSchema = z.object({
  full_name: z.string().trim().min(2, "Required").max(120),
  email: z.string().trim().email("Valid email required").max(200),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  cover_letter: z.string().trim().max(4000).optional().or(z.literal("")),
  resume_link: z.string().trim().url("Must be a valid URL").max(500).optional().or(z.literal("")),
});

function JobDetailPage() {
  const { jobId } = Route.useParams();
  const { data: job } = useSuspenseQuery(jobQuery(jobId));
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  if (!job) return null;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData(e.currentTarget);
      const parsed = formSchema.safeParse({
        full_name: fd.get("full_name"),
        email: fd.get("email"),
        phone: fd.get("phone") ?? "",
        cover_letter: fd.get("cover_letter") ?? "",
        resume_link: fd.get("resume_link") ?? "",
      });
      if (!parsed.success) {
        toast.error(parsed.error.issues[0]?.message ?? "Please check your inputs");
        return;
      }

      let resume_path: string | null = null;
      if (resumeFile) {
        if (resumeFile.size > 5 * 1024 * 1024) {
          toast.error("Resume must be 5MB or smaller.");
          return;
        }
        const allowed = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];
        if (!allowed.includes(resumeFile.type)) {
          toast.error("Resume must be PDF or Word.");
          return;
        }
        const ext = resumeFile.name.split(".").pop()?.toLowerCase() ?? "pdf";
        const path = `${job!.id}/${crypto.randomUUID()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("resumes")
          .upload(path, resumeFile, { contentType: resumeFile.type, upsert: false });
        if (upErr) throw upErr;
        resume_path = path;
      }

      if (!resume_path && !parsed.data.resume_link) {
        toast.error("Please attach a resume file or provide a resume link.");
        return;
      }

      const { error } = await supabase.from("applications").insert({
        job_id: job!.id,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        cover_letter: parsed.data.cover_letter || null,
        resume_path,
        resume_link: parsed.data.resume_link || null,
      });
      if (error) throw error;
      setSubmitted(true);
      toast.success("Application submitted.");
    } catch (err: any) {
      toast.error(err?.message ?? "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <PageHeader
        eyebrow={`Careers · ${job.department}`}
        title={job.title}
        lead={`${job.location} · ${job.employment_type}${job.experience_level ? " · " + job.experience_level : ""}`}
        crumbs={[{ label: "Careers", to: "/careers" }, { label: job.title }]}
      />

      <section className="container-x py-20 md:py-28 grid lg:grid-cols-12 gap-16">
        <article className="lg:col-span-7 space-y-12">
          <Link to="/careers" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors font-semibold">
            <ArrowLeft className="size-3.5" /> All openings
          </Link>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-6 border-y border-border py-6">
            <Meta label="Location" value={job.location} icon={<MapPin className="size-3.5" />} />
            <Meta label="Type" value={job.employment_type} icon={<Briefcase className="size-3.5" />} />
            {job.experience_level && <Meta label="Experience" value={job.experience_level} icon={<Clock className="size-3.5" />} />}
            {job.salary_range && <Meta label="Compensation" value={job.salary_range} />}
          </div>

          <Section title="About the role" body={job.description} />
          {job.responsibilities && <Section title="Responsibilities" body={job.responsibilities} />}
          <Section title="Requirements" body={job.requirements} />
        </article>

        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 bg-surface border border-border p-8 md:p-10">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle2 className="size-14 mx-auto text-accent" strokeWidth={1.2} />
                <h3 className="mt-6 text-ink">Application received.</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Thank you. Our team will review your application and contact you if your
                  profile matches our requirements.
                </p>
                <Link to="/careers" className="mt-8 inline-block text-[11px] uppercase tracking-[0.22em] font-semibold text-accent border-b border-accent pb-1 hover:opacity-80">
                  Browse other openings →
                </Link>
              </div>
            ) : (
              <>
                <p className="eyebrow text-accent">— Apply</p>
                <h3 className="mt-3 text-ink">Submit your application.</h3>
                <p className="caption mt-3">
                  All fields marked with an asterisk are required. Applications are reviewed within ten working days.
                </p>
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <Field name="full_name" label="Full name *" required maxLength={120} />
                  <Field name="email" label="Email *" type="email" required maxLength={200} />
                  <Field name="phone" label="Phone" type="tel" maxLength={40} />

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2">
                      Résumé (PDF / DOC, ≤5 MB)
                    </label>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                      className="w-full text-sm text-muted-foreground file:mr-4 file:border-0 file:bg-primary file:text-primary-foreground file:px-4 file:py-2.5 file:text-[11px] file:font-semibold file:uppercase file:tracking-[0.18em] hover:file:bg-primary-soft file:cursor-pointer cursor-pointer"
                    />
                  </div>

                  <Field name="resume_link" label="Or résumé link" type="url" placeholder="https://…" maxLength={500} />

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2">
                      Cover letter
                    </label>
                    <textarea
                      name="cover_letter"
                      rows={5}
                      maxLength={4000}
                      className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent resize-none transition"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-60"
                  >
                    {submitting && <Loader2 className="size-4 animate-spin" />}
                    Submit application
                  </button>
                  <p className="text-[10px] text-muted-foreground leading-relaxed pt-1">
                    By submitting, you consent to EatEpic Holdings processing your data for recruitment purposes.
                  </p>
                </form>
              </>
            )}
          </div>
        </aside>
      </section>
      <Footer />
    </div>
  );
}

function Meta({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div>
      <div className="eyebrow text-accent mb-1.5">{label}</div>
      <div className="text-sm text-ink inline-flex items-center gap-1.5">
        {icon}
        {value}
      </div>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <p className="eyebrow text-accent mb-3">— {title}</p>
      <h2 className="text-ink mb-5">{title}.</h2>
      <p className="text-foreground/85 leading-relaxed whitespace-pre-line text-[15px]">{body}</p>
    </div>
  );
}

function Field({
  name, label, type = "text", required = false, placeholder, maxLength,
}: { name: string; label: string; type?: string; required?: boolean; placeholder?: string; maxLength?: number }) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-2">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition"
      />
    </div>
  );
}

