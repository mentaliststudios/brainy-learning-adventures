import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Presentation, X, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { demoLogin, logout } from "@/lib/brainy/services";
import { resetDemo } from "@/lib/brainy/store";
import { HOME, useSession } from "./session";
import type { Role } from "@/lib/brainy/types";
import { cn } from "@/lib/utils";

const ROLES: [Role, string, string][] = [["student", "Aluno", "🧒"], ["parent", "Responsável", "👪"], ["teacher", "Professor", "👩‍🏫"], ["admin", "Admin", "🛠️"]];

export function DemoBar() {
  const [open, setOpen] = useState(false);
  const { session } = useSession();
  const navigate = useNavigate();
  return (
    <div className="fixed bottom-3 left-3 z-50 print:hidden">
      {open ? (
        <div className="flex flex-wrap items-center gap-1 rounded-2xl border bg-card/95 p-2 shadow-soft backdrop-blur">
          <span className="px-2 text-xs font-bold text-muted-foreground">Modo demonstração</span>
          {ROLES.map(([r, label, e]) => (
            <button key={r} onClick={() => { demoLogin(r); void navigate({ to: HOME[r] }); }} className={cn("rounded-xl px-3 py-2 text-sm font-bold transition hover:bg-accent", session?.role === r && "bg-primary text-primary-foreground hover:bg-primary")}>
              {e} {label}
            </button>
          ))}
          <button title="Restaurar dados de exemplo" aria-label="Restaurar dados de exemplo" onClick={() => { resetDemo(); toast.success("Dados de exemplo restaurados"); }} className="rounded-xl p-2 hover:bg-accent"><RotateCcw className="h-4 w-4" /></button>
          <button title="Sair" onClick={() => { logout(); void navigate({ to: "/" }); }} className="rounded-xl px-2 py-2 text-xs font-bold text-muted-foreground hover:bg-accent">Sair</button>
          <button aria-label="Fechar modo demonstração" onClick={() => setOpen(false)} className="rounded-xl p-2 hover:bg-accent"><X className="h-4 w-4" /></button>
        </div>
      ) : (
        <button onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-xs font-bold text-background shadow-soft">
          <Presentation className="h-4 w-4" /> Modo demonstração
        </button>
      )}
    </div>
  );
}
