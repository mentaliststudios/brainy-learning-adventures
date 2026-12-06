import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, Sparkles, GraduationCap, UsersRound, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Logo } from "@/components/brainy/brand";
import { HOME } from "@/components/brainy/session";
import { pageHead } from "@/components/brainy/shell";
import { Button } from "@/components/ui/button";
import { login } from "@/lib/brainy/services";
import type { Role } from "@/lib/brainy/types";

export const Route = createFileRoute("/")({
  head: () => pageHead("Acesso"),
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
    <main className="login-page relative isolate flex min-h-screen flex-col overflow-hidden px-4 py-5 sm:px-6 sm:py-7">
      <div aria-hidden="true" className="login-orb login-orb-one" />
      <div aria-hidden="true" className="login-orb login-orb-two" />
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <Logo size="md" />
        <span className="hidden rounded-full border border-white/60 bg-white/55 px-4 py-2 text-xs font-extrabold tracking-wide text-slate-600 shadow-sm backdrop-blur sm:inline-flex">
          ENGLISH · PLAY · DISCOVER
        </span>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-9 py-8 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:py-12">
        <section className="mx-auto w-full max-w-xl text-center md:mx-0 md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm font-extrabold text-[#A84D52] shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            Pequenas descobertas. Grandes conquistas.
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-800 sm:text-6xl lg:text-7xl">
            O inglês abre
            <br />
            <span className="text-[#E66B68]">um mundo</span> de
            <br />
            possibilidades.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-slate-600 sm:text-lg md:mx-0">
            Um espaço para aprender, brincar e crescer em dois idiomas — respeitando o ritmo e as conquistas de cada criança.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
            <motion.div
              animate={{ y: [0, -7, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-[2rem] border border-white/70 bg-white/60 p-3 shadow-xl shadow-rose-900/5 backdrop-blur"
            >
              <Logo size="lg" />
            </motion.div>
            <div className="hidden text-left sm:block">
              <p className="font-display text-xl font-extrabold text-slate-800">Learn · Play · Grow</p>
              <p className="mt-1 text-sm font-semibold text-slate-500">Your next adventure starts here.</p>
            </div>
          </div>
        </section>

        <section aria-label="Acesso à plataforma" className="mx-auto w-full max-w-md">
          <div className="login-card rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:p-8">
            {role === null ? (
              <>
                <div className="mb-6 text-center">
                  <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#FFF0EC] text-[#D96562]">
                    <Sparkles className="h-6 w-6" />
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-slate-800 sm:text-3xl">Vamos começar?</h2>
                  <p className="mt-2 text-sm text-slate-500">Escolha seu perfil para acessar a Brainy.</p>
                </div>
                <div className="grid gap-3">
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
                        <span className="mt-0.5 block text-xs font-semibold text-slate-500">Let's learn and play!</span>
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
                        <span className="mt-0.5 block text-xs font-semibold text-slate-500">Acompanhe cada conquista</span>
                      </span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-[#D96562]" />
                  </Button>
                </div>

                <div className="my-6 flex items-center gap-3">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">Acesso da equipe</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" onClick={() => chooseRole("teacher")} className="h-12 rounded-xl border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-white">
                    Professor
                  </Button>
                  <Button variant="outline" onClick={() => chooseRole("admin")} className="h-12 rounded-xl border-slate-200 bg-slate-50 font-bold text-slate-700 hover:bg-white">
                    Administrador
                  </Button>
                </div>
                <p className="mt-5 text-center text-xs leading-relaxed text-slate-400">
                  <ShieldCheck className="mr-1 inline h-3.5 w-3.5" /> Acesso protegido por usuário e senha.
                </p>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={() => chooseRole(null)} className="-ml-2 mb-3 h-9 rounded-lg px-3 text-slate-500 hover:bg-slate-100">
                  ← Voltar aos perfis
                </Button>
                <div className="mb-6">
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#D96562]">Acesso Brainy</p>
                  <h2 className="mt-1 font-display text-3xl font-extrabold text-slate-800">Olá, {ROLE_LABELS[role]}!</h2>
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
                    <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                      Senha
                    </label>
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
          </div>
        </section>
      </div>

      <footer className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-white/60 pt-5 text-xs font-semibold text-slate-500">
        <span>Aprender no seu ritmo. Crescer em dois idiomas.</span>
        <span className="font-extrabold tracking-wide text-[#D96562]">THAT'S BRAINY.</span>
      </footer>
    </main>
  );
}
