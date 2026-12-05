import languages from "../languages";
const LanguagesList = ({ wrongGuesses }) => {
  // console.log("wrongGuesses", wrongGuesses);
  const LangsElements = languages.map((lang, index) => {
    const isLanguageLost = wrongGuesses.length > index;
    // console.log("isLanguageLost", isLanguageLost);
    return (
      <span
        className={`px-1.5 py-0.5 rounded text-sm ${
          isLanguageLost ? "opacity-40 line-through" : ""
        }`}
        key={lang.name}
        style={{
          backgroundColor: lang.backgroundColor,
          color: lang.color,
          borderRadius: "3px",
          padding: "4.5px",
        }}
      >
        {lang.name}
      </span>
    );
  });
  return (
    <div className="flex flex-wrap items-center justify-center gap-0.5 gap-y-1.5">
      {LangsElements}
    </div>
  );
};
export default LanguagesList;
// this component displays the languages from "languages.js"
/**
 * will be updated every time user guesses wrong -> apply custom style to languages
 *
 * how to track that the last guess was wrong and pass it here?
 * we can pass the wrongGuesses list
 * map over the length of it and for each wrong guess we can apply the style
 *
 * if initially wrongGuesses was = ["a"] this means the length is 3,
 * so there should be one lang underlined or whatever style
 *
 * and we know the languages length "fixed" [a,b,c,d,...]
 *
 * if the index of the current language is less than the length of
 * wrong guesses array, 0 < 1 ? yes so -> apply style
 * 1 < 1 ? no so skip
 */
