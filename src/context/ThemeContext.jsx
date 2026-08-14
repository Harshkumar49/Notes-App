import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";


// Create Context
const ThemeContext = createContext(null);


// Theme Provider
export const ThemeProvider = ({ children }) => {

  const [darkMode, setDarkMode] = useState(() => {

    const savedTheme =
      localStorage.getItem("theme");

    return savedTheme === "dark";
  });


  // Apply theme
  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.documentElement.classList.remove(
        "dark"
      );

      localStorage.setItem(
        "theme",
        "light"
      );
    }

  }, [darkMode]);


  // Toggle theme
  const toggleTheme = () => {

    setDarkMode(
      (previousMode) => !previousMode
    );
  };


  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};


// useTheme Hook
export const useTheme = () => {

  const context = useContext(
    ThemeContext
  );

  if (!context) {
    throw new Error(
      "useTheme must be used inside ThemeProvider"
    );
  }

  return context;
};