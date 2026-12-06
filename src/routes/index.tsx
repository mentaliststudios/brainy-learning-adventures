import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, GraduationCap, UsersRound, BriefcaseBusiness, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brainy/brand";
import { HOME } from "@/components/brainy/session";
import { pageHead } from "@/components/brainy/shell";
import { Button } from "@/components/ui/button";
import { login } from "@/lib/brainy/services";
import type { Role } from "@/lib/brainy/types";

export const Route = createFileRoute("/")({
  head: () => pageHead("Acesso à plataforma"),
  component: Index,
});

const ROLE_LABELS: Record<Role, string> = {
  student: "Aluno",
  parent: "Responsável",
  teacher: "Professor",
  admin: "Administrador",
};

const ROLE_ICONS = {
  student: GraduationCap,
  parent: UsersRound,
  teacher: BriefcaseBusiness,
  admin: ShieldCheck,
};

function Index() {
  const [role, setRole] = useState<Role | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function chooseRole(nextRole: Role) {
    setRole(nextRole);
    setUsername("");
    setPassword("");
    setVisible(false);
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (role === null) return;
    const session = login(role, username, password);
    if (session) {
      void navigate({ to: HOME[role] });
      return;
    }
    setError("Usuário ou senha incorretos. Verifique os dados e tente novamente.");
  }

  return (
    <main className="platform-login min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[480px] flex-col items-center justify-center">
        <header className="mb-8 flex flex-col items-center">
          <Logo size="login" />
          <div className="mt-5 h-px w-16 bg-[#E8A09A]" />
        </header>

        <section aria-label="Acesso à plataforma Brainy" className="w-full rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_24px_70px_-38px_rgba(30,41,59,0.32)] sm:p-8">
          <div className="mb-7 text-center">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-[28px]">Acesso à plataforma</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {role ? "Informe suas credenciais para continuar." : "Selecione seu perfil para entrar."}
            </p>
          </div>

          {role === null ? (
            <div className="grid grid-cols-2 gap-3">
              {(Object.keys(ROLE_LABELS) as Role[]).map((item) => {
                const Icon = ROLE_ICONS[item];
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => chooseRole(item)}
                    className="group flex min-h-[112px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-4 text-slate-700 transition hover:border-[#E58B83] hover:bg-[#FFF9F7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#E58B83]/15"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#FFF0ED] text-[#C85E5A] transition group-hover:bg-[#FBE1DC]">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </span>
                    <span className="text-sm font-bold">{ROLE_LABELS[item]}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">Perfil selecionado</p>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-700">{ROLE_LABELS[role]}</p>
                </div>
                <button type="button" onClick={() => setRole(null)} className="text-xs font-bold text-[#B85C58] transition hover:text-[#923D3A]">
                  Alterar perfil
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label htmlFor="username" className="block text-sm font-bold text-slate-700">
                  Usuário
                  <input
                    id="username"
                    name="username"
                    className="platform-login-input mt-2 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#D87972] focus:ring-4 focus:ring-[#D87972]/10"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    autoComplete="username"
                    autoCapitalize="none"
                    autoFocus
                  />
                </label>

                <div>
                  <label htmlFor="password" className="block text-sm font-bold text-slate-700">Senha</label>
                  <div className="relative mt-2">
                    <input
                      id="password"
                      name="password"
                      className="platform-login-input h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-12 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#D87972] focus:ring-4 focus:ring-[#D87972]/10"
                      type={visible ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <button type="button" onClick={() => setVisible((current) => !current)} aria-label={visible ? "Ocultar senha" : "Mostrar senha"} className="absolute inset-y-0 right-0 grid w-12 place-items-center text-slate-400 transition hover:text-slate-700">
                      {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {error && <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{error}</p>}

                <Button className="mt-2 h-12 w-full rounded-xl bg-[#D96F69] text-sm font-extrabold text-white shadow-sm transition hover:bg-[#C85E59]" type="submit">
                  Entrar <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </form>
            </>
          )}
        </section>

        <footer className="mt-6 text-center text-xs font-medium text-slate-400">
          Brainy · Plataforma de aprendizagem
        </footer>
      </div>
    </main>
  );
}
