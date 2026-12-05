import clsx from "clsx";
const Keyboard = ({ onClick, correctGuesses, wrongGuesses, isGameOver }) => {
  const ALPHABET = "abcdefghijklmnopqrstuvwxyz";
  const letters = ALPHABET.split("").map((letter) => (
    <button
      disabled={isGameOver}
      onClick={() => onClick(letter)}
      className={clsx(
        "p-1 m-1 flex w-8 h-8 uppercase font-bold items-center justify-center bg-amber-400 rounded-sm text-gray-800 border border-white cursor-pointer",
        correctGuesses.includes(letter) && "bg-green-400",
        wrongGuesses.includes(letter) && "bg-red-600",
      )}
      key={letter}
    >
      {letter}
    </button>
  ));
  return (
    <div className="flex flex-wrap items-center justify-center">
      {letters}
    </div>
  );
};
export default Keyboard;
/**
 * this for keyboard, it will display letters and provide a feedback to
 * higher components
 *
 * that is when the user guesses "A", this "A" should be compared against
 * the correct word and the app should responds accordingly.
 *
 * => the handling function should be @ the top level because
 * the pressed letter will be compared to the correct
 * letters array
 * => correctGuesses, wrongGuesses are for styling letters
 **/
