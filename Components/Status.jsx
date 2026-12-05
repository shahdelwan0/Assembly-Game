import { useMemo, useState } from "react";
import { getFarewellText } from "../utils";
import clsx from "clsx";
const Status = ({ languageLost, isGameWon, isGameOver, isWrongGuess }) => {
  let status = "";
  if (isGameWon) {
    status = "You won";
  } else if (isGameOver) {
    status = "Game over";
  } else if (isWrongGuess && languageLost) {
    status = getFarewellText(languageLost);
  }
  console.log("status", status);
  console.log("languageLost", languageLost);
  return (
    <div
      className={`${isGameWon ? "bg-green-600 text-white" : isGameOver ? "bg-red-500" : isWrongGuess && languageLost ? "bg-violet-500 border border-dashed text-white" : ""} block h-20 w-full font-bold rounded-sm items-center justify-center flex`}
    >
      {status}
    </div>
  );
};
export default Status;
// this component has 4 states
/**
 * 1. win state -> if user guessed all letters correct
 * 2. lost language state -> each time the letter guessed is wrong
 * 3. game over state -> if wrong guessed letters reached 8 attempts
 * 4. default state -> it just displays nothing
 *
 *
 * for the status to work, it should have access to the language that was lost
 */
