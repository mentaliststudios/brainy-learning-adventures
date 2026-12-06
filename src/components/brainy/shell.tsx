import { Link } from "@tanstack/react-router";
import { BookOpen, ChartNoAxesCombined, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/brainy/services";
import { Logo } from "./brand";

export function StudentHeader() {
  return (
    <header className="student-header brainy-role-header sticky top-0 z-40 border-b bg-card/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
        <Link to="/aluno" aria-label="Brainy — início do aluno" className="transition-transform duration-200 hover:scale-[1.02]">
          <Logo size="sm" />
        </Link>
        <nav aria-label="Navegação do aluno" className="flex items-center gap-1 rounded-2xl bg-muted/70 p-1 sm:gap-2">
          <Button variant="ghost" size="sm" className="min-h-10 rounded-xl px-3 text-sm font-bold transition-all hover:bg-card hover:shadow-sm" asChild>
            <Link to="/aluno" aria-label="Minha biblioteca">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">Biblioteca</span>
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="min-h-10 rounded-xl px-3 text-sm font-bold transition-all hover:bg-card hover:shadow-sm" asChild>
            <Link to="/aluno/progresso" aria-label="Meu progresso">
              <ChartNoAxesCombined className="h-4 w-4" />
              <span className="hidden sm:inline">Meu progresso</span>
            </Link>
          </Button>
        </nav>
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive" asChild>
          <Link to="/" aria-label="Sair" title="Sair" onClick={logout}>
            <LogOut className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </header>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-7 brainy-page-title">
      <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{title}</h1>
      {subtitle && <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export function pageHead(title: string) {
  const description = "Brainy · Inglês com descobertas, brincadeiras e conquistas.";
  return {
    meta: [
      { title: `${title} · Brainy` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} · Brainy` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
