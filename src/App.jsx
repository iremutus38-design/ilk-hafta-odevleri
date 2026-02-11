import { useContext, useEffect } from "react";
import { ThemeContext } from "./context/ThemeContext";
import "./App.css";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div>
      <button onClick={toggleTheme}>
        Tema: {theme}
      </button>
    </div>
  );
}

export default App;
