export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
export function duration(minutes: number) {
  return [
    minutes >= 60 ? Math.floor(minutes / 60) + " h" : "",
    minutes % 60 ? (minutes % 60) + " min" : "",
  ]
    .filter(Boolean)
    .join(" ");
}
export function grade(selected: number[], correct: number[]) {
  return (
    selected.length === correct.length &&
    correct.every((x) => selected.includes(x))
  );
}
