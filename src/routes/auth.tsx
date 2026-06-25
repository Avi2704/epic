import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — EatEpic Holdings" },
      { name: "description", content: "Restricted access for EatEpic Holdings administrators." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If already logged in AND admin, send to dashboard
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (role) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function ensureAdmin(userId: string): Promise<boolean> {
    const { data: role } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId)
      .eq("role", "admin")
      .maybeSingle();
    if (role) return true;
    // Try one-time bootstrap: first user to register becomes admin.
    const { data: claimed } = await supabase.rpc("claim_admin");
    return claimed === true;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const { data: u } = await supabase.auth.getUser();
        const ok = await ensureAdmin(u.user!.id);
        if (!ok) {
          await supabase.auth.signOut();
          toast.error("This account does not have admin access. Ask an existing admin to grant the role.");
          return;
        }
        toast.success("Signed in.");
        navigate({ to: "/admin" });
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/auth" },
        });
        if (error) throw error;
        // If session is immediate (email confirmation disabled), claim admin now.
        if (data.session?.user) {
          const ok = await ensureAdmin(data.session.user.id);
          if (ok) {
            toast.success("Account created — you are the administrator.");
            navigate({ to: "/admin" });
            return;
          }
        }
        toast.success("Account created. An existing admin must grant you access before you can sign in.");
        setMode("signin");
      }
    } catch (err: any) {
      toast.error(err?.message ?? "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }


  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Nav />
      <main className="flex-1 grid place-items-center py-16 md:py-24">
        <div className="w-full max-w-md container-x">
          <p className="eyebrow">Restricted Access</p>
          <h1 className="mt-3 font-display text-3xl md:text-4xl tracking-tight text-ink">
            Administrator {mode === "signin" ? "Sign In" : "Registration"}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            For authorized EatEpic Holdings personnel only. Unauthorized access is prohibited.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4 border border-border bg-surface p-6">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                Corporate email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium hover:bg-primary-soft disabled:opacity-60"
            >
              {loading && <Loader2 className="size-4 animate-spin" />}
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
            <div className="pt-2 text-xs text-muted-foreground">
              {mode === "signin" ? (
                <>
                  Need an account?{" "}
                  <button type="button" onClick={() => setMode("signup")} className="text-accent hover:underline">
                    Register
                  </button>
                </>
              ) : (
                <>
                  Already registered?{" "}
                  <button type="button" onClick={() => setMode("signin")} className="text-accent hover:underline">
                    Sign in
                  </button>
                </>
              )}
              <span className="mx-2">·</span>
              <Link to="/" className="hover:text-foreground">Back to site</Link>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}
