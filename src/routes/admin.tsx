import {createFileRoute} from '@tanstack/react-router';
import {Admin} from '@/components/brainy/admin';
import {RoleGuard} from '@/components/brainy/session';
import {pageHead} from '@/components/brainy/shell';
export const Route=createFileRoute('/admin')({head:()=>pageHead('Gestão do programa'),component:()=> <RoleGuard role="admin"><Admin/></RoleGuard>});
