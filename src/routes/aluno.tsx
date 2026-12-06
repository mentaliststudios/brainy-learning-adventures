import {createFileRoute, Outlet} from '@tanstack/react-router';
import {RoleGuard} from '@/components/brainy/session';
export const Route=createFileRoute('/aluno')({component:()=> <RoleGuard role="student"><Outlet/></RoleGuard>});
