import { useEffect } from "react";
import { useThemeStore } from "./store/themeStore";
import ThemeToggle from "./components/ThemeToggle";
import "./index.css";

function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div>
      <h1>Zustand Theme App</h1>
      <ThemeToggle />
    </div>
  );
}

export default App;
