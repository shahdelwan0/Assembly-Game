import clsx from "clsx";

const WordToBeGuessed = ({ word, correctGuesses, wrongGuesses }) => {
  const wordLetters = word.split("").map((letter, idx) => {
    console.log({
      letter,
      correctGuesses,
      isCorrect: correctGuesses.includes(letter),
    });

    const isCorrect = correctGuesses.includes(letter);
    return (
      <span
        key={idx}
        className={clsx(
          "w-10 h-10 p-1 m-px flex items-center justify-center font-bold uppercase border-b",
          isCorrect ? "bg-green-400 text-gray-800 border-white" : "bg-neutral-700",
        )}
      >
        {letter}
      </span>
    );
  });
  return <div className="flex">{wordLetters}</div>;
};
export default WordToBeGuessed;
/**
 * this is for displaying the WordToBeGuessed by the user
 * letters in here should be compared to the ones guessed by user
 * to determine states and how the game will move forward
 */
