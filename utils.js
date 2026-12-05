import words from "./words.js";
export function getFarewellText(language) {
  const options = [
    `Farewell, ${language}`,
    `Adios, ${language}`,
    `R.I.P., ${language}`,
    `We'll miss you, ${language}`,
    `Oh no, not ${language}!`,
    `${language} bites the dust`,
    `Gone but not forgotten, ${language}`,
    `The end of ${language} as we know it`,
    `Off into the sunset, ${language}`,
    `${language}, it's been real`,
    `${language}, your watch has ended`,
    `${language} has left the building`,
  ];

  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}
// we want to return a random word from list of words ->
// we have to make the index random
export function getRandomWord(words) {
  const randomIndex = Math.floor(Math.random() * words.length);
  console.log(words[randomIndex]);
  return words[randomIndex];
}
// getRandomWord(words);
export const removeDuplicates = (array) => {
  return Array.from(new Set(array));
};
