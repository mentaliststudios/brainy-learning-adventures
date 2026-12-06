import { Link } from "@tanstack/react-router";
import { BookOpen, ChartNoAxesCombined, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/brainy/services";
import { Logo } from "./brand";

export function StudentHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-4">
        <Link to="/aluno" aria-label="Brainy — início do aluno">
          <Logo size="sm" />
        </Link>

        <nav aria-label="Navegação do aluno" className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" className="min-h-11 px-3" asChild>
            <Link to="/aluno" aria-label="My books">
              <BookOpen className="h-5 w-5" />
              <span className="hidden sm:inline">My books</span>
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="min-h-11 px-3" asChild>
            <Link to="/aluno/progresso" aria-label="My progress">
              <ChartNoAxesCombined className="h-5 w-5" />
              <span className="hidden sm:inline">My progress</span>
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            aria-label="Sair"
            title="Sair"
            onClick={logout}
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </nav>
      </div>
    </header>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-7">
      <h1 className="font-display text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1>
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
