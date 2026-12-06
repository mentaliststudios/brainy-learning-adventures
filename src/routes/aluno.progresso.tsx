import { createFileRoute } from "@tanstack/react-router";
import { ChartNoAxesCombined } from "lucide-react";
import { useSession } from "@/components/brainy/session";
import { StudentHeader, PageTitle, pageHead } from "@/components/brainy/shell";
import { ProgressDashboard } from "@/components/brainy/progress-dashboard";
export const Route = createFileRoute("/aluno/progresso")({ head: () => pageHead("Meu progresso"), component: Progress });
function Progress() {
  const { state, student } = useSession();
  return <><StudentHeader /><main className="mx-auto max-w-6xl px-4 py-8 pb-28 sm:px-6"><div className="mb-6 flex items-start gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary"><ChartNoAxesCombined className="h-6 w-6" /></span><div><p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-primary">Sua evolução</p><PageTitle title="Olha só o quanto você já aprendeu!" subtitle="Cada pequeno passo merece ser comemorado." /></div></div>{student && <ProgressDashboard state={state} student={student} />}</main></>;
}
