import {createFileRoute,useNavigate} from '@tanstack/react-router';
import {useSession} from '@/components/brainy/session';
import {LessonPlayer} from '@/components/brainy/lesson-player';
import {pageHead} from '@/components/brainy/shell';
import {isLessonUnlocked} from '@/lib/brainy/progress';
import {progressOf} from '@/lib/brainy/store';
export const Route=createFileRoute('/aluno/licao/$lessonId')({head:()=>pageHead('Play & learn'),component:Player});
function Player(){const {lessonId}=Route.useParams();const {state:s,student}=useSession();const navigate=useNavigate();const lesson=s.lessons.find(l=>l.id===lessonId);if(!student||!lesson)return <p>Lição não encontrada.</p>;if(!isLessonUnlocked(s.books,s.lessons,student.startBookId,progressOf(s,student.id),lessonId))return <p className="p-10">🔒 Finish the previous lesson!</p>;return <LessonPlayer key={lessonId} lesson={lesson} studentId={student.id} onExit={()=>void navigate({to:'/aluno/livro/$bookId',params:{bookId:lesson.bookId}})}/>}
