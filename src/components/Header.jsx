import { useSite } from "../contexts/SiteContext";

function Header() {
  const { theme, language, toggleTheme, toggleLanguage } = useSite();

  return (
    <header className="flex items-center justify-end gap-4 py-6 px-4">
      <button
        onClick={toggleLanguage}
        className="text-sm font-medium px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
      >
        {language === "tr" ? "SWITCH TO ENGLISH" : "TÜRKÇE'YE GEÇ"}
      </button>

      <button
        onClick={toggleTheme}
        className="relative w-14 h-7 rounded-full bg-gray-300 dark:bg-indigo-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        aria-label="Toggle dark mode"
      >
        <span
          className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 flex items-center justify-center text-xs ${
            theme === "dark" ? "translate-x-7" : "translate-x-0"
          }`}
        >
          {theme === "dark" ? "🌙" : "☀️"}
        </span>
      </button>
    </header>
  );
}

export default Header;
