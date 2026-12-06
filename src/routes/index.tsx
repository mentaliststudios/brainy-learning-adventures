import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, Sparkles, GraduationCap, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import { BrainMark, Logo } from "@/components/brainy/brand";
import { HOME } from "@/components/brainy/session";
import { pageHead } from "@/components/brainy/shell";
import { Button } from "@/components/ui/button";
import { demoLogin, login } from "@/lib/brainy/services";
import type { Role } from "@/lib/brainy/types";

export const Route = createFileRoute("/")({
  head: () => pageHead("Início"),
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

  function enterDemo(selectedRole: Role) {
    demoLogin(selectedRole);
    void navigate({ to: HOME[selectedRole] });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (role === null) return;

    const session = login(role, username, password);
    if (session) {
      void navigate({ to: HOME[role] });
      return;
    }

    setError("Não encontramos esse acesso. Confira os dados ou entre direto na demonstração.");
  }

  return (
    <main className="bg-hero min-h-screen px-4 py-6 sm:px-5 sm:py-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <Logo />
        <span className="hidden text-sm font-bold text-muted-foreground sm:block">
          Colégio Teresa de Calcutá
        </span>
        <span className="rounded-full bg-card px-3 py-2 text-xs font-bold text-primary">
          English starts here
        </span>
      </header>

      <div className="mx-auto grid max-w-5xl items-center gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-16">
        <section className="text-center md:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sunny/25 px-4 py-2 text-sm font-bold">
            <Sparkles className="h-4 w-4" />
            Pequenas descobertas. Grandes conquistas.
          </div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl md:text-7xl">
            <span className="text-primary">Hello,</span>
            <br />
            little explorer!
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground md:mx-0">
            Um mundo de inglês para descobrir, brincar e crescer. Vamos juntos?
          </p>

          <div className="mt-8 flex items-center justify-center gap-5 md:justify-start">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <BrainMark className="h-24 w-24 sm:h-28 sm:w-28" />
            </motion.div>
            <div className="text-left">
              <p className="font-display text-xl font-bold">
                Your next adventure
                <br />
                starts with Brainy!
              </p>
              <div className="mt-2 text-xl" aria-hidden="true">
                <span className="flex items-center gap-2 text-primary"><Sparkles className="h-5 w-5" /><span className="text-sm font-bold">Learn · Play · Grow</span></span>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="Acesso à plataforma" className="w-full">
          {role === null ? (
            <>
              <h2 className="mb-5 text-center font-display text-2xl font-bold">
                Quem vai explorar hoje?
              </h2>
              <div className="grid gap-3 sm:gap-4">
                <Button
                  variant="outline"
                  onClick={() => chooseRole("student")}
                  className="h-28 justify-between border-2 bg-card px-5 shadow-soft sm:h-32 sm:px-7"
                >
                  <span className="flex items-center gap-4 sm:gap-5">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal/15 text-4xl sm:h-20 sm:w-20 sm:text-5xl">
                      <GraduationCap className="h-9 w-9 text-teal" strokeWidth={1.7} />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-xl font-bold sm:text-2xl">
                        Sou aluno
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Let's learn and play!
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="shrink-0 text-primary" />
                </Button>

                <Button
                  variant="outline"
                  onClick={() => chooseRole("parent")}
                  className="h-28 justify-between border-2 bg-card px-5 shadow-soft sm:h-32 sm:px-7"
                >
                  <span className="flex items-center gap-4 sm:gap-5">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-sunny/20 text-4xl sm:h-20 sm:w-20 sm:text-5xl">
                      <UsersRound className="h-9 w-9 text-amber-600" strokeWidth={1.7} />
                    </span>
                    <span className="text-left">
                      <span className="block font-display text-xl font-bold sm:text-2xl">
                        Sou responsável
                      </span>
                      <span className="text-sm text-muted-foreground">
                        Acompanhe cada conquista
                      </span>
                    </span>
                  </span>
                  <ArrowRight className="shrink-0 text-primary" />
                </Button>
              </div>

              <div className="mt-7 text-center">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Acesso da equipe
                </p>
                <Button variant="link" onClick={() => chooseRole("teacher")}>
                  Professor
                </Button>
                <span className="text-border" aria-hidden="true">
                  •
                </span>
                <Button variant="link" onClick={() => chooseRole("admin")}>
                  Administrador
                </Button>
              </div>
            </>
          ) : (
            <div className="rounded-3xl border bg-card p-5 shadow-soft sm:p-7">
              <Button variant="ghost" onClick={() => chooseRole(null)}>
                ← Voltar
              </Button>
              <h2 className="my-4 font-display text-3xl font-bold">
                Olá, {ROLE_LABELS[role]}!
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <label htmlFor="username" className="block text-sm font-bold">
                  Usuário
                  <input
                    id="username"
                    name="username"
                    className="mt-2 h-14 w-full rounded-xl border bg-background px-4"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                    autoComplete="username"
                  />
                </label>

                <div>
                  <label htmlFor="password" className="block text-sm font-bold">
                    Senha
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="password"
                      name="password"
                      className="h-14 w-full rounded-xl border bg-background px-4 pr-16"
                      type={visible ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      autoComplete="current-password"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      className="absolute right-1 top-1 h-12 w-12"
                      aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                      aria-pressed={visible}
                      onClick={() => setVisible((current) => !current)}
                    >
                      {visible ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-destructive" role="alert" aria-live="polite">
                    {error}
                  </p>
                )}

                <Button className="w-full" size="lg" type="submit">
                  Entrar <ArrowRight />
                </Button>
              </form>

              <div className="my-5 border-t" />

              <Button
                variant="secondary"
                className="w-full"
                onClick={() => enterDemo(role)}
              >
                Entrar direto na demonstração
              </Button>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Usa um perfil fictício e não precisa de senha.
              </p>
            </div>
          )}
        </section>
      </div>

      <footer className="mx-auto max-w-5xl border-t pt-6 text-center text-sm text-muted-foreground">
        Aprender no seu ritmo. Crescer em dois idiomas.{" "}
        <span className="font-bold text-primary">That's Brainy.</span>
      </footer>
    </main>
  );
}
