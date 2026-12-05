import confetti from "canvas-confetti";
export function celebrate(big = true) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#F28B7D", "#FFC83D", "#3CC5B4", "#9B5DE5", "#4D9DE0"];
  confetti({ particleCount: big ? 160 : 50, spread: big ? 100 : 60, origin: { y: 0.6 }, colors });
  if (big) setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 70, origin: { x: 0 }, colors, shapes: ["star"] }), 250);
  if (big) setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 70, origin: { x: 1 }, colors, shapes: ["star"] }), 400);
}
