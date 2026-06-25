import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import { Loader2, Download, ArrowLeft, RefreshCw } from "lucide-react";

export const Route = createFileRoute("/_authenticated/admin/leads")({
  component: LeadsAdmin,
});

type Lead = {
  id: string;
  email: string;
  interest: "vendors" | "customers" | "careers" | "other";
  note: string | null;
  source: string;
  user_agent: string | null;
  created_at: string;
};

const INTERESTS = ["all", "vendors", "customers", "careers", "other"] as const;

function LeadsAdmin() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState<(typeof INTERESTS)[number]>("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const load = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error(error.message);
    else setLeads((data ?? []) as Lead[]);
    setLoading(false);
  };

  useEffect(() => {
    load();
    const ch = supabase
      .channel("leads-admin")
      .on("postgres_changes", { event: "*", schema: "public", table: "leads" }, load)
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, []);

  const filtered = useMemo(() => {
    return leads.filter((l) => {
      if (email && !l.email.toLowerCase().includes(email.toLowerCase())) return false;
      if (interest !== "all" && l.interest !== interest) return false;
      if (from && new Date(l.created_at) < new Date(from)) return false;
      if (to && new Date(l.created_at) > new Date(to + "T23:59:59")) return false;
      return true;
    });
  }, [leads, email, interest, from, to]);

  const exportCsv = () => {
    if (filtered.length === 0) {
      toast.error("No leads to export");
      return;
    }
    const headers = ["created_at", "email", "interest", "note", "source", "user_agent"];
    const escape = (v: unknown) => {
      const s = v == null ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const rows = filtered.map((l) =>
      [l.created_at, l.email, l.interest, l.note ?? "", l.source, l.user_agent ?? ""]
        .map(escape)
        .join(","),
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <main className="flex-1 container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <Link
              to="/_authenticated/admin"
              className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1 mb-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to admin
            </Link>
            <h1 className="text-3xl">Leads</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {filtered.length} of {leads.length} submissions
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={load}
              className="inline-flex items-center gap-2 border border-border px-4 py-2 text-sm hover:bg-muted"
            >
              <RefreshCw className="w-4 h-4" /> Refresh
            </button>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 bg-foreground text-background px-4 py-2 text-sm hover:opacity-90"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6 p-4 border border-border bg-muted/30">
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
              Email contains
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="search@example.com"
              className="w-full border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
              Interest
            </label>
            <select
              value={interest}
              onChange={(e) => setInterest(e.target.value as typeof interest)}
              className="w-full border border-border bg-background px-3 py-2 text-sm"
            >
              {INTERESTS.map((i) => (
                <option key={i} value={i}>
                  {i === "all" ? "All" : i.charAt(0).toUpperCase() + i.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
              From
            </label>
            <input
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
              To
            </label>
            <input
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20 text-muted-foreground">
            <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading leads…
          </div>
        ) : filtered.length === 0 ? (
          <div className="border border-border p-12 text-center text-muted-foreground">
            No leads match the current filters.
          </div>
        ) : (
          <div className="overflow-x-auto border border-border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Interest</th>
                  <th className="px-4 py-3 font-medium">Note</th>
                  <th className="px-4 py-3 font-medium">Source</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((l) => (
                  <tr key={l.id} className="border-t border-border align-top">
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {new Date(l.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <a href={`mailto:${l.email}`} className="hover:underline">
                        {l.email}
                      </a>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block px-2 py-0.5 text-xs uppercase tracking-wider bg-muted">
                        {l.interest}
                      </span>
                    </td>
                    <td className="px-4 py-3 max-w-md">{l.note || "—"}</td>
                    <td className="px-4 py-3 text-muted-foreground">{l.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
