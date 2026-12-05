const Header = () => {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <h1 className="text-2xl font-bold">Assembly: Endgame</h1>
      <p className="text-sm text-white/50">
        Guess the word in under 8 attempts to keep the programming world safe
        from Assembly!
      </p>
    </div>
  );
};
export default Header;
/**
 * this is a static component, it does not do anything rather than rendering text
 */
