import { useState } from "react";
import { getFarewellText, getRandomWord, removeDuplicates } from "./utils";
import Header from "./Components/Header";
import Keyboard from "./Components/Keyboard";
import Status from "./Components/Status";
import WordToBeGuessed from "./Components/WordToBeGuessed";
import words from "./words";
import NewGame from "./Components/NewGame";
import LanguagesList from "./Components/LanguagesList";
import languages from "./languages";
const App = () => {
  // ==========> states
  const [wordToBeGuessed, setWordToBeGuessed] = useState(() =>
    getRandomWord(words),
  );
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [farewellMessage, setFarewellMessage] = useState("");
  // ==========> derived states
  const correctGuesses = guessedLetters.filter((letter) =>
    wordToBeGuessed.includes(letter),
  );
  const wrongGuesses = guessedLetters.filter(
    (letter) => !wordToBeGuessed.includes(letter),
  );
  const languageLost =
    wrongGuesses.length == 0 ? "" : languages[wrongGuesses.length - 1].name;
  console.log("languageLost", languageLost);
  const isLastGuessCorrect = correctGuesses.includes(
    guessedLetters[guessedLetters.length - 1],
  );
  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];

  const isWrongGuess =
    lastGuessedLetter != null && !wordToBeGuessed.includes(lastGuessedLetter);

  const isGameLost = wrongGuesses.length >= languages.length - 1;
  console.log("isGameLost", isGameLost);
  const isGameWon =
    correctGuesses.length == wordToBeGuessed.length && !isGameLost;
  console.log("isGameWon", isGameWon);
  const isGameOver = isGameWon || isGameLost;
  // ==========> functions
  const onClick = (guessedLetter) => {
    console.log(guessedLetter);
    setGuessedLetters((prevGuessedLetter) => {
      // to prevent duplicates, we can use Sets
      // or we can use the filter method
      return removeDuplicates([...prevGuessedLetter, guessedLetter]);
    });
  };
  const handleNewGame = () => {
    const newGame = getRandomWord(words);
    setGuessedLetters([]);
    setWordToBeGuessed(newGame);
  };

  return (
    <div className="flex flex-col justify-center items-center gap-2 max-w-[500px] mx-auto">
      <Header />

      <Status
        languageLost={languageLost}
        isGameWon={isGameWon}
        isGameOver={isGameOver}
        isWrongGuess={isWrongGuess}
      />

      <LanguagesList wrongGuesses={wrongGuesses} />
      <WordToBeGuessed
        word={wordToBeGuessed}
        correctGuesses={correctGuesses}
        wrongGuesses={wrongGuesses}
      />
      <Keyboard
        onClick={onClick}
        correctGuesses={correctGuesses}
        wrongGuesses={wrongGuesses}
        isGameOver={isGameOver}
      />
      {isGameOver && <NewGame onClick={handleNewGame} />}
    </div>
  );
};
export default App;
