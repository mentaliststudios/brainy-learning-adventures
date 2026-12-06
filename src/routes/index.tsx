import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, GraduationCap, UsersRound, ShieldCheck } from "lucide-react";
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
  student: "aluno",
  parent: "responsável",
  teacher: "professor",
  admin: "administrador",
};

function Index() {
  const [role, setRole] = useState<Role | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function chooseRole(nextRole: Role | null) {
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
    setError("Usuário ou senha incorretos. Confira seus dados e tente novamente.");
  }

  return (
    <main className="platform-login login-landscape min-h-screen px-4 py-8 sm:px-6 sm:py-12">
      <div className="login-layout mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[480px] flex-col items-center justify-center">
        <header className="login-brand mb-8 flex flex-col items-center">
          <Logo size="login" />
          <div className="mt-5 h-px w-16 bg-[#E8A09A]" />
        </header>

        <section aria-label="Acesso à plataforma Brainy" className="login-panel login-card w-full rounded-[2rem] border border-white/80 bg-white/95 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:p-8">
          {role === null ? (
            <>
              <div className="mb-6 text-center">
                <h1 className="font-display text-2xl font-extrabold text-slate-800 sm:text-3xl">Acesso à plataforma</h1>
                <p className="mt-2 text-sm text-slate-500">Selecione seu perfil para continuar.</p>
              </div>

              <div className="login-role-grid grid gap-3">
                <Button
                  variant="outline"
                  onClick={() => chooseRole("student")}
                  className="login-role-button h-auto min-h-[88px] justify-between rounded-2xl border-slate-200 bg-white px-4 py-4 text-slate-800 shadow-sm hover:border-[#E98A82] hover:bg-[#FFF8F6] sm:px-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#E8F6F4] text-[#2F9188]">
                      <GraduationCap className="h-8 w-8" strokeWidth={1.8} />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-lg font-extrabold">Sou aluno</span>
                      <span className="mt-0.5 block text-xs font-semibold text-slate-500">Acesso do estudante</span>
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#D96562]" />
                </Button>

                <Button
                  variant="outline"
                  onClick={() => chooseRole("parent")}
                  className="login-role-button h-auto min-h-[88px] justify-between rounded-2xl border-slate-200 bg-white px-4 py-4 text-slate-800 shadow-sm hover:border-[#E6B85C] hover:bg-[#FFFCF4] sm:px-5"
                >
                  <span className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#FFF5DF] text-[#B88425]">
                      <UsersRound className="h-7 w-7" strokeWidth={1.8} />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-lg font-extrabold">Sou responsável</span>
                      <span className="mt-0.5 block text-xs font-semibold text-slate-500">Acompanhamento do aluno</span>
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#D96562]" />
                </Button>
              </div>

              <div className="login-team-divider my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-200" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Acesso da equipe</span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>
              <div className="login-team-grid grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => chooseRole("teacher")} className="h-12 rounded-xl border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-white">
                  Professor
                </Button>
                <Button variant="outline" onClick={() => chooseRole("admin")} className="h-12 rounded-xl border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-white">
                  Administrador
                </Button>
              </div>
              <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">
                <ShieldCheck className="mr-1 inline h-3.5 w-3.5" /> Acesso com usuário e senha.
              </p>
            </>
          ) : (
            <>
              <Button variant="ghost" onClick={() => chooseRole(null)} className="-ml-2 mb-3 h-9 rounded-lg px-3 text-slate-500 hover:bg-slate-100">
                ← Voltar aos perfis
              </Button>
              <div className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D96562]">Acesso Brainy</p>
                <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-800">Olá, {ROLE_LABELS[role]}!</h1>
                <p className="mt-2 text-sm text-slate-500">Digite seu usuário e sua senha para continuar.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label htmlFor="username" className="block text-sm font-bold text-slate-700">
                  Usuário
                  <input
                    id="username"
                    name="username"
                    className="login-input mt-2 h-14 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-base text-slate-800 outline-none transition focus:border-[#E27A73] focus:bg-white focus:ring-4 focus:ring-[#E27A73]/10"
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
                      className="login-input h-14 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 pr-14 text-base text-slate-800 outline-none transition focus:border-[#E27A73] focus:bg-white focus:ring-4 focus:ring-[#E27A73]/10"
                      type={visible ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      className="absolute right-1 top-1 h-12 w-12 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                      aria-pressed={visible}
                      onClick={() => setVisible((current) => !current)}
                    >
                      {visible ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert" aria-live="polite">
                    {error}
                  </p>
                )}

                <Button className="login-submit h-14 w-full rounded-xl bg-[#E36E69] text-base font-extrabold text-white shadow-lg shadow-rose-900/15 hover:bg-[#D65E5A]" size="lg" type="submit">
                  Entrar na Brainy <ArrowRight className="ml-1 h-5 w-5" />
                </Button>
              </form>
              <p className="mt-5 text-center text-xs text-slate-400">Seus dados de acesso são fornecidos pela equipe da escola.</p>
            </>
          )}
        </section>

        <footer className="login-footer mt-6 text-center text-xs font-medium text-slate-400">
          Brainy · Plataforma de aprendizagem
        </footer>
      </div>
    </main>
  );
}
