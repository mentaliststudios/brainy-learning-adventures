import { Link } from '@tanstack/react-router';
import { BookOpen, ChartNoAxesCombined, LogOut } from 'lucide-react';
import { Logo } from './brand';
import { Button } from '@/components/ui/button';
import { logout } from '@/lib/brainy/services';
export function StudentHeader(){return <header className="border-b bg-card"><div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4"><Link to="/aluno"><Logo /></Link><nav className="flex gap-2"><Button variant="ghost" asChild><Link to="/aluno"><BookOpen/><span className="hidden sm:inline">My books</span></Link></Button><Button variant="ghost" asChild><Link to="/aluno/progresso"><ChartNoAxesCombined/><span className="hidden sm:inline">My progress</span></Link></Button><Button variant="ghost" asChild><Link to="/" onClick={logout}><LogOut/></Link></Button></nav></div></header>}
export function PageTitle({title,subtitle}:{title:string;subtitle?:string}){return <div className="mb-7"><h1 className="font-display text-3xl font-extrabold md:text-4xl">{title}</h1>{subtitle&&<p className="mt-1 text-muted-foreground">{subtitle}</p>}</div>}
export function pageHead(title:string){const description='Brainy · Inglês com descobertas, brincadeiras e conquistas.';return {meta:[{title:`${title} · Brainy`},{name:'description',content:description},{property:'og:title',content:`${title} · Brainy`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}}
