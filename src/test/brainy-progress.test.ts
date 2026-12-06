import {describe,it,expect} from 'vitest';
import {createSeed} from '@/lib/brainy/seed';
import {bookLessons,emptyProgress,isBookUnlocked,isLessonUnlocked,starsFor} from '@/lib/brainy/progress';
describe('Brainy sequential learning',()=>{
 it('has 3 books, 12 students, 3 teachers, 2 classes and 6 parents',()=>{const s=createSeed();expect([s.books.length,s.students.length,s.teachers.length,s.classes.length,s.parents.length]).toEqual([3,12,3,2,6])});
 it('requires all previous lessons and prevents opening the next book early',()=>{const s=createSeed();const p=emptyProgress();expect(isLessonUnlocked(s.books,s.lessons,'starter',p,'starter-l0')).toBe(true);expect(isLessonUnlocked(s.books,s.lessons,'starter',p,'starter-l1')).toBe(false);expect(isBookUnlocked(s.books,s.lessons,'starter',p,'b1')).toBe(false);for(const l of bookLessons(s.lessons,'starter'))p.completed[l.id]={stars:3,accuracy:100,timeSec:100,completedAt:'2026-12-05',stages:{}};expect(isBookUnlocked(s.books,s.lessons,'starter',p,'b1')).toBe(true);expect(isLessonUnlocked(s.books,s.lessons,'starter',p,'b1-l0')).toBe(true);expect(isLessonUnlocked(s.books,s.lessons,'starter',p,'b1-l1')).toBe(false)});
 it('allows a teacher to override a locked lesson',()=>{const s=createSeed();const p=emptyProgress();p.overrides=['starter-l5'];expect(isLessonUnlocked(s.books,s.lessons,'starter',p,'starter-l5')).toBe(true)});
 it('returns 1–3 stars based on accuracy',()=>{expect(starsFor(0)).toBe(3);expect(starsFor(2)).toBe(2);expect(starsFor(3)).toBe(1)});
});
