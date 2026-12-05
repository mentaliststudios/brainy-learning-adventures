import type { Item, Lesson, Question, Stage } from "./types";

interface Theme { title: string; emoji: string; words: Item[]; phrase: string; intro: string; story: string }

export const THEMES: Record<string, Theme> = {
  welcome: { title: "Welcome Lesson", emoji: "👋", intro: "Hello, friend! Welcome to Brainy. Let's learn English together!", phrase: "Hello! My name is Brainy.", story: "Brainy wakes up. Brainy says hello. Brainy waves goodbye.", words: [{ word: "Hello", emoji: "👋" }, { word: "Goodbye", emoji: "🙋" }, { word: "Friend", emoji: "🧒" }, { word: "Teacher", emoji: "👩‍🏫" }] },
  colors: { title: "Colors", emoji: "🎨", intro: "Today we learn colors! The world is full of colors.", phrase: "My favorite color is blue.", story: "The sun is yellow. The apple is red. The leaf is green.", words: [{ word: "Red", emoji: "🍎" }, { word: "Blue", emoji: "🫐" }, { word: "Yellow", emoji: "🌞" }, { word: "Green", emoji: "🍀" }] },
  animals: { title: "Animals", emoji: "🐶", intro: "Let's meet some animals! Listen carefully.", phrase: "I like dogs. Do you like cats?", story: "The dog runs. The cat sleeps. The bird sings. The fish swims.", words: [{ word: "Dog", emoji: "🐶" }, { word: "Cat", emoji: "🐱" }, { word: "Bird", emoji: "🐦" }, { word: "Fish", emoji: "🐟" }] },
  numbers: { title: "Numbers", emoji: "🔢", intro: "Let's count together! One, two, three!", phrase: "I am six years old.", story: "One star. Two moons. Three rockets fly away.", words: [{ word: "One", emoji: "1️⃣" }, { word: "Two", emoji: "2️⃣" }, { word: "Three", emoji: "3️⃣" }, { word: "Four", emoji: "4️⃣" }] },
  family: { title: "Family", emoji: "👨‍👩‍👧", intro: "This is my family. I love my family!", phrase: "This is my mom.", story: "Mom cooks. Dad reads. Baby laughs. Grandma hugs everyone.", words: [{ word: "Mom", emoji: "👩" }, { word: "Dad", emoji: "👨" }, { word: "Baby", emoji: "👶" }, { word: "Grandma", emoji: "👵" }] },
  food: { title: "Food", emoji: "🍕", intro: "Yummy! Let's talk about food.", phrase: "I am hungry. I want pizza, please.", story: "Breakfast is bread. Lunch is rice. Dinner is pizza.", words: [{ word: "Pizza", emoji: "🍕" }, { word: "Apple", emoji: "🍎" }, { word: "Bread", emoji: "🍞" }, { word: "Milk", emoji: "🥛" }] },
  toys: { title: "Toys", emoji: "🧸", intro: "Let's play! What toys do you have?", phrase: "Let's play with the ball!", story: "The ball bounces. The teddy bear smiles. The kite flies high.", words: [{ word: "Ball", emoji: "⚽" }, { word: "Teddy bear", emoji: "🧸" }, { word: "Kite", emoji: "🪁" }, { word: "Car", emoji: "🚗" }] },
  body: { title: "My Body", emoji: "🖐️", intro: "Touch your head! Let's learn body parts.", phrase: "I have two hands.", story: "Clap your hands. Stomp your feet. Shake your head.", words: [{ word: "Hand", emoji: "🖐️" }, { word: "Eye", emoji: "👁️" }, { word: "Foot", emoji: "🦶" }, { word: "Ear", emoji: "👂" }] },
  clothes: { title: "Clothes", emoji: "👕", intro: "Time to get dressed! Let's learn clothes.", phrase: "I am wearing a red shirt.", story: "Put on your shirt. Put on your shoes. Put on your hat.", words: [{ word: "Shirt", emoji: "👕" }, { word: "Shoes", emoji: "👟" }, { word: "Hat", emoji: "🧢" }, { word: "Dress", emoji: "👗" }] },
  weather: { title: "Weather", emoji: "🌦️", intro: "How is the weather today?", phrase: "It is sunny today.", story: "In the morning it is sunny. Then it is cloudy. At night it rains.", words: [{ word: "Sunny", emoji: "☀️" }, { word: "Rainy", emoji: "🌧️" }, { word: "Cloudy", emoji: "☁️" }, { word: "Snowy", emoji: "❄️" }] },
  school: { title: "At School", emoji: "🏫", intro: "Welcome to school! Open your backpack.", phrase: "Can I borrow a pencil, please?", story: "I open my book. I take my pencil. I draw a happy sun.", words: [{ word: "Book", emoji: "📘" }, { word: "Pencil", emoji: "✏️" }, { word: "Backpack", emoji: "🎒" }, { word: "Scissors", emoji: "✂️" }] },
  house: { title: "My House", emoji: "🏠", intro: "Come in! This is my house.", phrase: "My bedroom is upstairs.", story: "I sleep in the bed. I eat at the table. I watch TV on the sofa.", words: [{ word: "Bed", emoji: "🛏️" }, { word: "Door", emoji: "🚪" }, { word: "Sofa", emoji: "🛋️" }, { word: "Window", emoji: "🪟" }] },
  feelings: { title: "Feelings", emoji: "😊", intro: "How do you feel today?", phrase: "I feel happy today!", story: "Tom is happy. Then he is sad. His friend helps and Tom smiles again.", words: [{ word: "Happy", emoji: "😊" }, { word: "Sad", emoji: "😢" }, { word: "Angry", emoji: "😠" }, { word: "Sleepy", emoji: "😴" }] },
  jobs: { title: "Jobs", emoji: "👩‍🚒", intro: "What do you want to be when you grow up?", phrase: "I want to be a doctor.", story: "The doctor helps. The chef cooks. The firefighter is brave.", words: [{ word: "Doctor", emoji: "🧑‍⚕️" }, { word: "Chef", emoji: "🧑‍🍳" }, { word: "Firefighter", emoji: "🧑‍🚒" }, { word: "Farmer", emoji: "🧑‍🌾" }] },
  transport: { title: "Transport", emoji: "🚌", intro: "Let's go! How do you go to school?", phrase: "I go to school by bus.", story: "The bus is big. The plane is fast. The bike is fun.", words: [{ word: "Bus", emoji: "🚌" }, { word: "Plane", emoji: "✈️" }, { word: "Bike", emoji: "🚲" }, { word: "Boat", emoji: "⛵" }] },
  nature: { title: "Nature", emoji: "🌳", intro: "Let's explore nature together!", phrase: "Look at the beautiful flower!", story: "The tree is tall. The flower is pink. The river is long.", words: [{ word: "Tree", emoji: "🌳" }, { word: "Flower", emoji: "🌸" }, { word: "River", emoji: "🏞️" }, { word: "Mountain", emoji: "⛰️" }] },
  sports: { title: "Sports", emoji: "⚽", intro: "Ready, set, go! Let's play sports.", phrase: "I can swim very fast!", story: "Ana plays soccer. Leo plays tennis. Everybody runs and jumps.", words: [{ word: "Soccer", emoji: "⚽" }, { word: "Tennis", emoji: "🎾" }, { word: "Swim", emoji: "🏊" }, { word: "Run", emoji: "🏃" }] },
  space: { title: "Space", emoji: "🚀", intro: "Three, two, one, blast off! Let's go to space.", phrase: "I can see the moon and the stars.", story: "The rocket flies. The astronaut waves. The moon shines bright.", words: [{ word: "Rocket", emoji: "🚀" }, { word: "Moon", emoji: "🌙" }, { word: "Star", emoji: "⭐" }, { word: "Planet", emoji: "🪐" }] },
};

function quizFrom(words: Item[], pool: Item[]): Question[] {
  return words.slice(0, 3).map((w, i) => {
    const others = pool.filter((p) => p.word !== w.word);
    const a = others[i % Math.max(1, others.length)] ?? w;
    const b = others[(i + 1) % Math.max(1, others.length)] ?? w;
    const pos = i % 3;
    const opts = [a, b];
    opts.splice(pos, 0, w);
    return { prompt: `Where is the ${w.word.toLowerCase()}?`, options: opts, answer: pos, hint: `Dica: procure ${w.emoji}` };
  });
}

export function buildStages(themeKey: string, lessonId: string): Stage[] {
  const t = THEMES[themeKey];
  if (!t) return [];
  const s = (n: number) => `${lessonId}-s${n}`;
  return [
    { id: s(1), type: "audio", title: "Introduction", text: t.intro },
    { id: s(2), type: "flashcards", title: "New Words", items: t.words },
    { id: s(3), type: "match", title: "New Words Match", items: t.words },
    { id: s(4), type: "audio", title: "Useful Phrases", text: t.phrase },
    { id: s(5), type: "speaking", title: "Listen & Repeat", text: t.phrase },
    { id: s(6), type: "video", title: "Story", text: t.story, items: t.words },
    { id: s(7), type: "quiz", title: "Game", questions: quizFrom(t.words, t.words) },
  ];
}

export function buildReview(themeKeys: string[], lessonId: string): Stage[] {
  const words = themeKeys.flatMap((k) => THEMES[k]?.words.slice(0, 2) ?? []);
  const s = (n: number) => `${lessonId}-s${n}`;
  return [
    { id: s(1), type: "audio", title: "Introduction", text: "Great job! Let's review what you learned." },
    { id: s(2), type: "flashcards", title: "Review Words", items: words.slice(0, 6) },
    { id: s(3), type: "match", title: "Review Match", items: words.slice(0, 4) },
    { id: s(4), type: "quiz", title: "Checkpoint Game", questions: quizFrom(words.slice(2, 6), words) },
  ];
}

export const BOOK_PLAN: { id: string; title: string; level: string; color: "teal" | "grape" | "sky"; emoji: string; description: string; lessons: (string | string[])[] }[] = [
  { id: "starter", title: "Brainy Starter", level: "4–5 anos", color: "teal", emoji: "🌈", description: "Primeiras palavras: cores, animais, números e família.", lessons: ["welcome", "colors", "animals", "numbers", "family", ["colors", "animals", "numbers"], "food", "toys"] },
  { id: "b1", title: "Brainy 1", level: "6–7 anos", color: "grape", emoji: "🎒", description: "Corpo, roupas, clima e o dia a dia na escola.", lessons: ["welcome", "body", "clothes", "weather", "school", ["body", "clothes", "weather"], "house", "feelings"] },
  { id: "b2", title: "Brainy 2", level: "8–11 anos", color: "sky", emoji: "🚀", description: "Profissões, transportes, natureza, esportes e o espaço.", lessons: ["welcome", "jobs", "transport", "nature", ["jobs", "transport", "nature"], "sports", "space"] },
];

export function seedLessons(): Lesson[] {
  const out: Lesson[] = [];
  for (const b of BOOK_PLAN) {
    let n = 0;
    b.lessons.forEach((entry, order) => {
      const id = `${b.id}-l${order}`;
      if (Array.isArray(entry)) {
        out.push({ id, bookId: b.id, order, title: "Review Checkpoint", kind: "review", emoji: "🏁", stages: buildReview(entry, id) });
      } else if (entry === "welcome") {
        out.push({ id, bookId: b.id, order, title: "Welcome Lesson", kind: "welcome", emoji: "👋", stages: buildStages("welcome", id) });
      } else {
        n++;
        const t = THEMES[entry];
        out.push({ id, bookId: b.id, order, title: `Lesson ${n} · ${t?.title ?? entry}`, kind: "lesson", emoji: t?.emoji ?? "📖", stages: buildStages(entry, id) });
      }
    });
  }
  return out;
}
