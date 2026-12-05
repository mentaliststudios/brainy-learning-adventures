import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useBrainy } from "@/lib/brainy/store";
import type { Role } from "@/lib/brainy/types";

export function useSession() {
  const s = useBrainy();
  const session = s.session;
  return {
    state: s,
    session,
    student: session?.role === "student" ? s.students.find((x) => x.id === session.userId) : undefined,
    parent: session?.role === "parent" ? s.parents.find((x) => x.id === session.userId) : undefined,
    teacher: session?.role === "teacher" ? s.teachers.find((x) => x.id === session.userId) : undefined,
  };
}

export const HOME: Record<Role, "/aluno" | "/responsavel" | "/professor" | "/admin"> = { student: "/aluno", parent: "/responsavel", teacher: "/professor", admin: "/admin" };

/** Client-side guard for the demo; a real backend must enforce roles on the server too. */
export function RoleGuard({ role, children }: { role: Role; children: ReactNode }) {
  const { session } = useSession();
  const navigate = useNavigate();
  const ok = session?.role === role;
  useEffect(() => { if (!ok) void navigate({ to: "/" }); }, [ok, navigate]);
  return ok ? <>{children}</> : null;
}
