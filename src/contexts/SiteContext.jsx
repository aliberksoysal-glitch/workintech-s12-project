import { createContext, useEffect, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const SiteContext = createContext();

export function useSite() {
  return useContext(SiteContext);
}

export function SiteProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  const [language, setLanguage] = useLocalStorage("language", "tr");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "tr" ? "en" : "tr"));
  };

  return (
    <SiteContext.Provider
      value={{ theme, language, toggleTheme, toggleLanguage }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export default SiteContext;
