# Brainy Learning Adventures

# PROMPT PARA O LOVABLE — Brainy (demo)



Copie tudo abaixo da linha e cole no Lovable.



---



Build a complete, beautiful, production-looking **demo web app** called **Brainy**: a bilingual (English immersion) learning platform for children aged 4 to 11, used on tablets in class and at home. It is a pitch demo for the school's owners, so it must look polished and show the full product vision. Use **mock data stored in local state/localStorage**, but structure the data layer (types, services, hooks) so it can be swapped for Supabase later. UI language: **Brazilian Portuguese** for parents, teachers and admins; for students use very short text, big icons and English words (kids are learning English). Tablet-first, fully responsive (landscape tablet is the main target), works on phone and desktop too. Tech: React + TypeScript + Tailwind + shadcn/ui, with Framer Motion animations.



## Brand and design

- Brand: **Brainy**, bilingual program at Colégio Teresa de Calcutá. Mascot/logo is a friendly pink-salmon brain with a colorful "BRAINY" wordmark (B green, R pink, A purple, I orange, N blue, Y red). I will upload the logo, use it in the header, login and loading screens.

- Visual style: **playful but premium**. Think Duolingo-level polish for kids, NOT a boring corporate look. Warm salmon/coral primary (#F28B7D-ish), sunny yellow (#FFC83D) accents, plus teal, purple and blue as secondary colors for books. Soft gradients, rounded corners (2xl), big touch targets (min 56px), generous spacing, friendly rounded font (e.g. Nunito or Baloo 2), subtle shadows, playful micro-animations, confetti and star animations on achievements.

- Each book has its own color and cover illustration (generated with CSS/SVG gradients and emoji/icons is fine).

- Must look far prettier and more modern than typical LMS/language-platform interfaces.



## Roles and login

Landing/login screen with the Brainy logo and four options:

1. **Aluno** (student) and **Responsável** (parent) as the two big, main buttons. Students and parents use the SAME app.

2. **Professor** and **Administrador** as small, discreet links at the bottom/side ("Acesso da equipe").

Login with username + password (student logins are created by the admin at enrollment; for the demo, include one-tap demo accounts: Aluno demo, Responsável demo, Professor demo, Admin demo). Simple role-based routing and route guards.



## Student area

1. **Home / Meus livros**: greeting with name and avatar, current book highlighted as a big card with progress ring, next books shown locked (padlock). Books unlock sequentially: when a student finishes all lessons of a book (e.g. 60 lessons), the next book unlocks with a celebration animation.

2. **Book page**: grid/path of lesson tiles (Welcome Lesson, Lesson 1…N, Review checkpoints). States: completed (star + check), current (pulsing), locked. Lessons must be done IN ORDER; locked lessons cannot be opened.

3. **Lesson player** (the core): full-screen, kid-friendly. A top progress bar and a side/bottom stepper with the lesson stages, such as: Introduction, New Words, New Words Match, Useful Phrases, Listen & Repeat, Story/Video, Game, Review. Each stage has a type:

   - Audio/listen (play audio with animated waveform)

   - Flashcards (image + word + audio)

   - Match game (drag/tap to match word and image)

   - Speaking (microphone button "Tap to record", records and plays back the student's voice with the browser MediaRecorder API; no scoring needed)

   - Quiz (multiple choice with big images)

   - Video

   Demo content: create 2 books with sample lessons using placeholder content (e.g. Animals, Colors, Family, Food), emoji/illustrations and browser text-to-speech (speechSynthesis in en-US) as stand-in audio.

4. **Anti-skip security (very important)**:

   - The audio/video player has NO seek bar, no fast-forward and no skip. Only play/pause and replay.

   - The "Next" button stays disabled (visibly locked with a friendly tooltip like "Escute até o final!") until the audio/video has fully played AND the stage activity is completed correctly.

   - Detect tab/app blur: if the student leaves the lesson, pause playback and require resuming.

   - Quizzes/matches require completion; wrong answers give gentle retry with hints; no way to bypass.

   - Lessons can't be marked complete unless every stage was completed; the system logs time spent, plays completed and attempts per stage.

   - Teacher has an "override unlock" action in the teacher panel.

5. **Meu progresso**: gamified and visual: progress ring per book, lessons completed, weekly streak calendar, stars, badges/achievements (e.g. "10 lessons!", "Week streak"), time studied, and a "next goal" card. Students must clearly SEE their own progress.

6. Lesson completion screen with stars (1 to 3 based on accuracy), confetti and the Brainy mascot cheering.



## Parent area (Responsável)

- Same app and login. Parent selects a child (support multiple children).

- Dashboard: child's current book and level, progress ring, lessons completed this week, streak, time studied, recent achievements, last lessons with scores, and teacher comments.

- **Watch at home**: parent can open the child's completed lessons in review mode (read-only replay of the lesson content, without affecting progress).

- Simple, reassuring, beautiful charts (Recharts).



## Teacher area (Professor)

- List of classes and students with progress overview (who is behind, who is ahead, per book and lesson).

- Student detail: lesson history, accuracy, time, attempts, recorded voice samples (play back), notes/comments visible to parents.

- Actions: unlock/override a lesson, reset a lesson, write a comment for parents, mark attendance.

- Class view for in-class use: all students on tablets at their own level, with live status chips (working, finished lesson, needs help) simulated with mock data.



## Admin area (Administrador)

Clean sidebar dashboard:

1. **Livros**: "Adicionar novo livro" (title, level/order, color, cover image upload, description). Edit, reorder, archive.

2. **Lições** inside each book: "Adicionar nova lição" with a stage builder: add/reorder stages (audio, flashcards, match, speaking, quiz, video) and upload content (images, audio files, videos; store as local object URLs/base64 in the demo). Live preview of the lesson as the student would see it.

3. **Alunos**: enroll student (name, birth date, class, starting book/level), auto-generate login and password, link parent accounts, edit, deactivate.

4. **Turmas e professores**: create classes, assign teachers and students.

5. **Responsáveis**: manage parent accounts.

6. **Relatórios**: overall platform stats (active students, lessons completed, average progress, retention), simple charts, and a CSV export button.

Everything in the admin should actually work in the demo (create book, add lesson, enroll student, see them appear in the student area).



## Seed data

Pre-populate: 3 books (Brainy Starter, Brainy 1, Brainy 2) with 6 to 8 sample lessons each (full content for at least 3 lessons so the player can be demoed end-to-end), 12 students at different levels and progress, 3 teachers, 2 classes, 6 parents, realistic progress history, badges and teacher comments. Show the multilevel concept clearly: students in the same class working on different books at the same time.



## Quality bar

- Smooth page transitions, skeleton loaders, empty states, toasts, accessible contrast, keyboard-friendly.

- No placeholder "lorem ipsum" in the UI; all text meaningful.

- Add a small "Modo demonstração" banner/switch to quickly jump between roles for presentations.

- Clean folder structure, reusable components, typed models: Book, Lesson, Stage, Student, Parent, Teacher, Class, Progress, Achievement.



Start by building the design system, login, student home, book page and the lesson player with anti-skip logic. Then admin, then parent and teacher areas. Keep everything working together.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/dfa83e00-eb04-4907-937b-50fea89113f6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
