export const ADULT_AGE = 18;

export function calculateAge(birthday: string | null | undefined): number | null {
  if (!birthday) return null;
  const [y, m, d] = birthday.split('-').map(Number);
  if (!y || !m || !d) return null;

  const today = new Date();
  const age = today.getFullYear() - y;
  const hadBirthday =
    today.getMonth() + 1 > m || (today.getMonth() + 1 === m && today.getDate() >= d);
  return hadBirthday ? age : age - 1;
}

export function isAdult(birthday: string | null | undefined): boolean {
  const age = calculateAge(birthday);
  return age !== null && age >= ADULT_AGE;
}