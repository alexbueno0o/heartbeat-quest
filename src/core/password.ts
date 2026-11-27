// Forgiving on purpose: "Patata " is still patata.
export const normalise = (value: string) => value.trim().toLowerCase();

export const isCorrect = (input: string, expected: string) => normalise(input) === normalise(expected);
