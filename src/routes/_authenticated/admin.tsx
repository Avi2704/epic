import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import { Loader2, Plus, Pencil, Trash2, Download, ExternalLink, LogOut, X } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin")({
  component: AdminDashboard,
});

type Job = {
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
  is_active: boolean;
  posted_at: string;
};

type Application = {
  id: string;
  job_id: string;
  full_name: string;
  email: string;
  phone: string | null;
  cover_letter: string | null;
  resume_path: string | null;
  resume_link: string | null;
  status: "new" | "reviewing" | "shortlisted" | "rejected" | "hired";
  created_at: string;
  jobs: { title: string } | null;
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"jobs" | "applications">("jobs");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<Job> | null>(null);

  async function load() {
    setLoading(true);
    const [jobsRes, appsRes] = await Promise.all([
      supabase.from("jobs").select("*").order("posted_at", { ascending: false }),
      supabase.from("applications").select("*, jobs(title)").order("created_at", { ascending: false }),
    ]);
    if (jobsRes.error) toast.error(jobsRes.error.message);
    else setJobs(jobsRes.data as Job[]);
    if (appsRes.error) toast.error(appsRes.error.message);
    else setApps(appsRes.data as Application[]);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  async function toggleActive(j: Job) {
    const { error } = await supabase.from("jobs").update({ is_active: !j.is_active }).eq("id", j.id);
    if (error) toast.error(error.message);
    else { toast.success(`Job ${!j.is_active ? "activated" : "deactivated"}.`); load(); }
  }

  async function deleteJob(id: string) {
    if (!confirm("Delete this job and all its applications?")) return;
    const { error } = await supabase.from("jobs").delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Job deleted."); load(); }
  }

  async function saveJob(j: Partial<Job>) {
    const payload = {
      title: j.title!,
      department: j.department!,
      location: j.location!,
      employment_type: j.employment_type || "Full-time",
      experience_level: j.experience_level || null,
      description: j.description!,
      requirements: j.requirements!,
      responsibilities: j.responsibilities || null,
      salary_range: j.salary_range || null,
      is_active: j.is_active ?? true,
    };
    const res = j.id
      ? await supabase.from("jobs").update(payload).eq("id", j.id)
      : await supabase.from("jobs").insert(payload);
    if (res.error) toast.error(res.error.message);
    else { toast.success(`Job ${j.id ? "updated" : "created"}.`); setEditing(null); load(); }
  }

  async function updateAppStatus(id: string, status: Application["status"]) {
    const { error } = await supabase.from("applications").update({ status }).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Status updated."); load(); }
  }

  async function deleteApp(a: Application) {
    if (!confirm(`Delete application from ${a.full_name}?`)) return;
    if (a.resume_path) await supabase.storage.from("resumes").remove([a.resume_path]);
    const { error } = await supabase.from("applications").delete().eq("id", a.id);
    if (error) toast.error(error.message);
    else { toast.success("Application deleted."); load(); }
  }

  async function downloadResume(path: string) {
    const { data, error } = await supabase.storage.from("resumes").createSignedUrl(path, 60);
    if (error || !data) { toast.error(error?.message ?? "Could not create link"); return; }
    window.open(data.signedUrl, "_blank");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <section className="border-b border-border bg-surface-2/40">
        <div className="container-x py-8 flex items-end justify-between gap-4 flex-wrap">
          <div>
            <p className="eyebrow">Administrator</p>
            <h1 className="mt-2 font-display text-3xl md:text-4xl tracking-tight text-ink">Careers Dashboard</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/admin/leads" className="inline-flex items-center gap-2 text-sm border border-border px-3 py-2 hover:bg-surface-2">
              Leads
            </Link>
            <button onClick={signOut} className="inline-flex items-center gap-2 text-sm border border-border px-3 py-2 hover:bg-surface-2">
              <LogOut className="size-4" /> Sign out
            </button>
          </div>
        </div>
        <div className="container-x flex gap-1 border-t border-border">
          {(["jobs", "applications"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm uppercase tracking-wider border-b-2 ${
                tab === t ? "border-accent text-ink" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {t} {t === "jobs" ? `(${jobs.length})` : `(${apps.length})`}
            </button>
          ))}
        </div>
      </section>

      <main className="flex-1 container-x py-10">
        {loading ? (
          <div className="grid place-items-center py-24"><Loader2 className="size-6 animate-spin text-muted-foreground" /></div>
        ) : tab === "jobs" ? (
          <>
            <div className="flex flex-wrap gap-2 justify-end mb-4">
              <Link
                to="/admin/jobs/new"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:bg-primary-soft"
              >
                <Plus className="size-4" /> Post New Job
              </Link>
              <button
                onClick={() => setEditing({ is_active: true, employment_type: "Full-time" })}
                className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-surface-2"
              >
                <Plus className="size-4" /> Quick add
              </button>
            </div>
            <div className="border border-border overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-surface-2 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Title</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {jobs.map((j) => (
                    <tr key={j.id} className="hover:bg-surface-2/40">
                      <td className="px-4 py-3 font-medium text-ink">{j.title}</td>
                      <td className="px-4 py-3 text-muted-foreground">{j.department}</td>
                      <td className="px-4 py-3 text-muted-foreground">{j.location}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => toggleActive(j)} className={`text-xs px-2 py-1 ${j.is_active ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`}>
                          {j.is_active ? "Active" : "Paused"}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => setEditing(j)} className="p-1.5 hover:text-accent" title="Edit"><Pencil className="size-4" /></button>
                        <button onClick={() => deleteJob(j.id)} className="p-1.5 hover:text-destructive" title="Delete"><Trash2 className="size-4" /></button>
                      </td>
                    </tr>
                  ))}
                  {jobs.length === 0 && (
                    <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">No jobs yet. Create your first opening.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="border border-border overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-surface-2 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Position</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Resume</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {apps.map((a) => (
                  <tr key={a.id} className="hover:bg-surface-2/40 align-top">
                    <td className="px-4 py-3 font-medium text-ink">
                      {a.full_name}
                      {a.cover_letter && <details className="mt-1 text-xs text-muted-foreground"><summary className="cursor-pointer">Cover letter</summary><p className="mt-1 whitespace-pre-line max-w-md">{a.cover_letter}</p></details>}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{a.jobs?.title ?? "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <a href={`mailto:${a.email}`} className="hover:text-accent block">{a.email}</a>
                      {a.phone && <span className="block text-xs">{a.phone}</span>}
                    </td>
                    <td className="px-4 py-3">
                      {a.resume_path && (
                        <button onClick={() => downloadResume(a.resume_path!)} className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
                          <Download className="size-3" /> File
                        </button>
                      )}
                      {a.resume_link && (
                        <a href={a.resume_link} target="_blank" rel="noopener noreferrer" className="ml-2 inline-flex items-center gap-1 text-xs text-accent hover:underline">
                          <ExternalLink className="size-3" /> Link
                        </a>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <select value={a.status} onChange={(e) => updateAppStatus(a.id, e.target.value as Application["status"])} className="text-xs border border-input bg-background px-2 py-1">
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="rejected">Rejected</option>
                        <option value="hired">Hired</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground tabular">{new Date(a.created_at).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => deleteApp(a)} className="p-1.5 hover:text-destructive"><Trash2 className="size-4" /></button>
                    </td>
                  </tr>
                ))}
                {apps.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">No applications yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {editing && <JobEditor job={editing} onClose={() => setEditing(null)} onSave={saveJob} />}
      <Footer />
    </div>
  );
}

function JobEditor({ job, onClose, onSave }: { job: Partial<Job>; onClose: () => void; onSave: (j: Partial<Job>) => void }) {
  const [j, setJ] = useState<Partial<Job>>(job);
  const set = (k: keyof Job) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setJ((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 bg-foreground/40 grid place-items-center p-4 overflow-auto">
      <div className="bg-background border border-border w-full max-w-3xl my-8">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-display text-xl text-ink">{j.id ? "Edit Job" : "New Job"}</h2>
          <button onClick={onClose}><X className="size-5" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (!j.title || !j.department || !j.location || !j.description || !j.requirements) { toast.error("Fill all required fields."); return; } onSave(j); }} className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <Grid>
            <Inp label="Title *" value={j.title ?? ""} onChange={set("title")} />
            <Inp label="Department *" value={j.department ?? ""} onChange={set("department")} />
            <Inp label="Location *" value={j.location ?? ""} onChange={set("location")} />
            <Sel label="Employment Type" value={j.employment_type ?? "Full-time"} onChange={set("employment_type")} options={["Full-time","Part-time","Contract","Internship"]} />
            <Inp label="Experience Level" value={j.experience_level ?? ""} onChange={set("experience_level")} placeholder="e.g. 5+ years" />
            <Inp label="Salary Range" value={j.salary_range ?? ""} onChange={set("salary_range")} />
          </Grid>
          <Txt label="Description *" rows={4} value={j.description ?? ""} onChange={set("description")} />
          <Txt label="Responsibilities" rows={4} value={j.responsibilities ?? ""} onChange={set("responsibilities")} />
          <Txt label="Requirements *" rows={4} value={j.requirements ?? ""} onChange={set("requirements")} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={j.is_active ?? true} onChange={(e) => setJ((p) => ({ ...p, is_active: e.target.checked }))} />
            Active (visible on careers page)
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm border border-border">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm bg-primary text-primary-foreground hover:bg-primary-soft">{j.id ? "Save changes" : "Create job"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

const Grid = ({ children }: { children: React.ReactNode }) => <div className="grid md:grid-cols-2 gap-4">{children}</div>;
const Inp = ({ label, ...p }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div><label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</label><input {...p} className="w-full border border-input bg-background px-3 py-2 text-sm" /></div>
);
const Txt = ({ label, ...p }: { label: string } & React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <div><label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</label><textarea {...p} className="w-full border border-input bg-background px-3 py-2 text-sm resize-y" /></div>
);
const Sel = ({ label, options, ...p }: { label: string; options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div><label className="block text-xs uppercase tracking-wider text-muted-foreground mb-1">{label}</label><select {...p} className="w-full border border-input bg-background px-3 py-2 text-sm">{options.map((o) => <option key={o} value={o}>{o}</option>)}</select></div>
);
