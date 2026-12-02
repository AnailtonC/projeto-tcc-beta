import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { TEACHERS_ENABLED } from "@/lib/features";
import type { Tables } from "@/integrations/supabase/types";

export type Profile = Tables<"profiles">;
export type AppRole = "admin" | "teacher" | "student";

interface AuthContextValue {
  session: Session | null;
  user: User | null;
  ready: boolean;
  profile: Profile | null | undefined;
  roles: AppRole[];
  isAdmin: boolean;
  isTeacher: boolean;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const qc = useQueryClient();

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  const profileQ = useQuery({
    queryKey: ["me", "profile", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const rolesQ = useQuery({
    queryKey: ["me", "roles", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", userId!);
      if (error) throw error;
      return (data ?? []).map((r) => r.role as AppRole);
    },
  });

  const roles = rolesQ.data ?? [];
  const value: AuthContextValue = {
    session,
    user: session?.user ?? null,
    ready,
    profile: userId ? profileQ.data : null,
    roles,
    isAdmin: roles.includes("admin"),
    isTeacher: TEACHERS_ENABLED && roles.includes("teacher"),
    refreshProfile: async () => {
      await qc.invalidateQueries({ queryKey: ["me"] });
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export async function fetchRoles(userId: string): Promise<AppRole[]> {
  const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId);
  return (data ?? []).map((r) => r.role as AppRole);
}

export function homeForRoles(roles: AppRole[]) {
  if (roles.includes("admin")) return "/admin" as const;
  if (TEACHERS_ENABLED && roles.includes("teacher")) return "/professor" as const;
  return "/painel" as const;
}

import { useRouteContext } from "@tanstack/react-router";
/** Signed-in user id inside the protected area (set by the _authenticated gate). */
export function useUserId(): string {
  return useRouteContext({ from: "/_authenticated" }).userId;
}
