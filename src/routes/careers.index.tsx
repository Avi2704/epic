import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, MapPin, Briefcase, Clock } from "lucide-react";


type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  experience_level: string | null;
  salary_range: string | null;
  posted_at: string;
};

const jobsQuery = queryOptions({
  queryKey: ["jobs", "public"],
  queryFn: async (): Promise<Job[]> => {
    const { data, error } = await supabase
      .from("jobs")
      .select("id, title, department, location, employment_type, experience_level, salary_range, posted_at")
      .eq("is_active", true)
      .order("posted_at", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
});

export const Route = createFileRoute("/careers/")({
  head: () => ({
    meta: [
      { title: "Careers — EatEpic Holdings" },
      { name: "description", content: "Open roles across technology, operations, and corporate affairs at EatEpic Holdings." },
      { property: "og:title", content: "Careers — EatEpic Holdings" },
      { property: "og:description", content: "Build the institutional infrastructure of Asia's home-cooked food economy." },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(jobsQuery),
  component: CareersPage,
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-8 text-sm text-muted-foreground">
      Could not load openings: {error.message}
    </div>
  ),
});

function CareersPage() {
  const { data: jobs } = useSuspenseQuery(jobsQuery);
  const qc = useQueryClient();

  useEffect(() => {
    const channel = supabase
      .channel("public:jobs")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "jobs" },
        () => {
          qc.invalidateQueries({ queryKey: ["jobs", "public"] });
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [qc]);



  const byDept = jobs.reduce<Record<string, Job[]>>((acc, j) => {
    (acc[j.department] ??= []).push(j);
    return acc;
  }, {});

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <PageHeader
        eyebrow="EE · Careers"
        title="Build the institutional infrastructure of home-cooked food."
        lead="We hire experienced operators, engineers, and corporate-affairs professionals across our portfolio. All roles are direct employment with EatEpic Holdings."
        crumbs={[{ label: "Careers" }]}
      />

      <section className="container-x py-20 md:py-28">
        <div className="grid md:grid-cols-12 gap-8 items-end border-b border-border pb-6">
          <div className="md:col-span-8">
            <p className="eyebrow text-accent mb-4">— Index 01</p>
            <h2 className="text-ink">
              {jobs.length} open {jobs.length === 1 ? "position" : "positions"} across the Group.
            </h2>
          </div>
          <p className="md:col-span-4 md:text-right text-xs text-muted-foreground tabular uppercase tracking-[0.18em]">
            Updated {new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="mt-16 border border-dashed border-border p-16 text-center">
            <p className="text-muted-foreground">
              There are no open positions at this time. Please check back soon.
            </p>
          </div>
        ) : (
          <div className="mt-14 space-y-20">
            {Object.entries(byDept).map(([dept, list], di) => (
              <div key={dept}>
                <div className="flex items-baseline gap-5 mb-2">
                  <span className="font-mono text-[11px] text-accent tracking-widest">
                    {String(di + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-ink">{dept}</h3>
                  <span className="ml-auto eyebrow">{list.length} {list.length === 1 ? "role" : "roles"}</span>
                </div>
                <ul className="mt-6 border-t border-border">
                  {list.map((j) => (
                    <li key={j.id} className="border-b border-border">
                      <Link
                        to="/careers/$jobId"
                        params={{ jobId: j.id }}
                        className="group grid md:grid-cols-12 items-baseline gap-6 py-8 md:py-10 hover:bg-surface-2/60 transition-colors px-2 -mx-2"
                      >
                        <div className="md:col-span-6">
                          <div className="font-display text-2xl md:text-3xl text-ink leading-tight group-hover:text-accent transition-colors" style={{ fontVariationSettings: '"opsz" 96, "SOFT" 30' }}>
                            {j.title}
                          </div>
                        </div>
                        <div className="md:col-span-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5 text-accent/70" />{j.location}</span>
                          <span className="inline-flex items-center gap-1.5"><Briefcase className="size-3.5 text-accent/70" />{j.employment_type}</span>
                          {j.experience_level && (
                            <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5 text-accent/70" />{j.experience_level}</span>
                          )}
                          {j.salary_range && <span className="tabular text-ink/70">{j.salary_range}</span>}
                        </div>
                        <div className="md:col-span-1 md:text-right">
                          <ArrowRight className="size-5 inline-block text-foreground/40 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}

