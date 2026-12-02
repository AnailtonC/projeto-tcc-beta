import { describe, expect, it, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { TEACHERS_ENABLED } from "./features";
import { homeForRoles } from "@/hooks/use-auth";

describe("teacher area switch", () => {
  it("is disabled in this version", () => expect(TEACHERS_ENABLED).toBe(false));
  it("sends teachers to the student panel while disabled", () => expect(homeForRoles(["student", "teacher"])).toBe("/painel"));
  it("sends admins to /admin", () => expect(homeForRoles(["student", "admin"])).toBe("/admin"));
});
