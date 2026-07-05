type PluralizeRuOptions = {
  number: number;
  one: string;
  few: string;
  many: string;
};

const TWO = 2;
const FOUR = 4;
const TEN = 10;
const ELEVEN = 11;
const FOURTEEN = 14;
const HUNDRED = 100;

export function pluralizeRu({
  number, one, few, many,
}: PluralizeRuOptions) {
  const abs = Math.abs(number);
  const lastTwo = abs % HUNDRED;
  const lastOne = abs % TEN;

  if (lastTwo >= ELEVEN && lastTwo <= FOURTEEN) {
    return many;
  }
  if (lastOne === 1) {
    return one;
  }
  if (lastOne >= TWO && lastOne <= FOUR) {
    return few;
  }

  return many;
}
