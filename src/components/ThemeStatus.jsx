import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ThemeStatus() {
  const { theme } = useContext(ThemeContext);

  return <p>Aktif Tema: {theme}</p>;
}

export default ThemeStatus;

