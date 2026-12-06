import {createFileRoute} from '@tanstack/react-router';
import {useSession} from '@/components/brainy/session';
import {StudentHeader,PageTitle,pageHead} from '@/components/brainy/shell';
import {ProgressDashboard} from '@/components/brainy/progress-dashboard';
export const Route=createFileRoute('/aluno/progresso')({head:()=>pageHead('My progress'),component:Progress});
function Progress(){const {state,student}=useSession();return <><StudentHeader/><main className="mx-auto max-w-6xl px-5 py-8 pb-24"><PageTitle title="Look how far you've come! ⭐" subtitle="Every little step counts."/>{student&&<ProgressDashboard state={state} student={student}/>}</main></>}
