# Assembly Endgame - AI Agent Instructions

## Project Overview
A Hangman-style word guessing game where wrong guesses cause programming languages to "die" sequentially. Built with React 19 RC, Vite, and Tailwind CSS v4.

## Architecture & State Management

### Core Game State ([App.jsx](App.jsx))
All game state lives in `App.jsx` - **no context or external state management**. Key states:
- `wordToBeGuessed`: Random word from [words.js](words.js) (487 English words)
- `guessedLetters`: Array tracking all guesses (correct + wrong)
- Derived states calculated from these two sources, never stored separately

### Derived State Pattern (Critical)
Game status is **always derived, never stored**:
```jsx
const correctGuesses = guessedLetters.filter(letter => wordToBeGuessed.includes(letter));
const wrongGuesses = guessedLetters.filter(letter => !wordToBeGuessed.includes(letter));
const isGameWon = correctGuesses.length == wordToBeGuessed.length && !isGameLost;
const isGameLost = wrongGuesses.length >= languages.length - 1;
```
Never add separate status flags - recalculate from `guessedLetters` and `wordToBeGuessed`.

### Game Mechanics
- 9 programming languages in [languages.js](languages.js) act as "lives" (HTML → Assembly)
- Each wrong guess "kills" one language (displayed via underline in [LanguagesList.jsx](Components/LanguagesList.jsx))
- Game ends when: all letters guessed (win) OR wrongGuesses >= 8 (loss)
- Index mapping: `wrongGuesses.length - 1` maps to current lost language

## Component Architecture

### Unidirectional Data Flow
```
App.jsx (state + logic)
  ↓ props only
Components (presentation + event bubbling)
```

**No component manages its own game state** - they receive props and call parent handlers:
- `<Keyboard onClick={onClick} />` bubbles letter clicks up
- `<Status languageLost={...} />` receives computed status
- `<WordToBeGuessed word={...} />` displays current word
- `<LanguagesList wrongGuesses={...} />` styles based on wrong count

### Key Components
- **Keyboard.jsx**: 26-button grid, uses `clsx` for conditional styling (green=correct, red=wrong, amber=default)
- **Status.jsx**: 4 display states - default (empty), farewell message (wrong guess), "You won", "Game Over"
- **LanguagesList.jsx**: Maps over 9 languages, applies underline when `index < wrongGuesses.length`
- **WordToBeGuessed.jsx**: Splits word into letter spans (always visible - not traditional Hangman)

## Styling Conventions

### Tailwind CSS v4 with @tailwindcss/vite
Using inline utility classes exclusively - **no separate CSS files except [index.css](index.css)** (Tailwind imports only):
```jsx
className={clsx(
  "base-classes",
  condition && "conditional-classes"
)}
```

### Layout Pattern
Root layout in [App.jsx](App.jsx):
```jsx
<div className="flex flex-col justify-center items-center gap-2 max-w-[500px] mx-auto">
```
All components fit within 500px centered container.

### Dynamic Styling
Languages use inline styles for brand colors from [languages.js](languages.js):
```jsx
style={{ backgroundColor: lang.backgroundColor, color: lang.color }}
```

## Utility Functions ([utils.js](utils.js))

### getFarewellText(language)
Returns random farewell message for lost language - called only on wrong guesses. Array of 12 variations.

### getRandomWord(words)
Math.random() over words array - used in initial state and new game. **Never filter or validate words.**

### removeDuplicates(array)
Uses `Array.from(new Set(array))` - essential for preventing duplicate letter tracking.

## Development Workflow

### Commands
```bash
npm run dev      # Start dev server (Vite)
npm run build    # Production build
npm run preview  # Preview production build
```

### Dependencies
- React 19 RC (experimental) - uses modern hooks only (useState, useMemo)
- Vite (latest) - HMR configured in [vite.config.js](vite.config.js)
- Tailwind CSS v4 via Vite plugin - no PostCSS config needed
- `clsx` for className composition

### File Structure Rules
- Components in `Components/` directory (PascalCase.jsx)
- Data files at root ([words.js](words.js), [languages.js](languages.js))
- Single utility file [utils.js](utils.js) at root

## Critical Gotchas

1. **Game Over Logic**: Check `wrongGuesses.length >= languages.length - 1` (not `languages.length`) - last language is Assembly at index 8
2. **Farewell Timing**: Only show farewell on wrong guesses, not correct ones - use `isLastGuessCorrect` check
3. **Duplicate Prevention**: Always use `removeDuplicates()` when updating `guessedLetters`
4. **Index Mapping**: `languages[wrongGuesses.length - 1]` gets current lost language (handle empty case)
5. **Keyboard Disable**: Button's `disabled={isGameOver}` prevents clicks after game ends

## Testing the Game

Test these flows:
- Win condition: Guess all unique letters in word before 8 wrong guesses
- Loss condition: Make 8+ wrong guesses
- New game: Verify state resets completely (new word, cleared guesses)
- Edge case: Words with repeated letters (e.g., "apple") - count as one correct guess
