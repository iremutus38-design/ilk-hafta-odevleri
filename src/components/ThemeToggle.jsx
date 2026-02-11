import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeToggle() {
  const { toggleTheme } = useContext(ThemeContext);

  return <button onClick={toggleTheme}>Temayı Değiştir</button>;
}

export default ThemeToggle;
