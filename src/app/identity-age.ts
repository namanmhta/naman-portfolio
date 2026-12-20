const birthYear = 2003;
const indiaOffset = (5 * 60 + 30) * 60_000;

function birthday(year: number) {
  return Date.UTC(year, 2, 22) - indiaOffset;
}

export function decimalAge(now: number) {
  const year = new Date(now + indiaOffset).getUTCFullYear();
  const lastYear = now < birthday(year) ? year - 1 : year;
  const last = birthday(lastYear);
  const next = birthday(lastYear + 1);
  return `${(lastYear - birthYear + (now - last) / (next - last)).toFixed(4)} y/o`;
}
