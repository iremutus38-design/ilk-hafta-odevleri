import { useThemeStore } from "../store/themeStore";

function ThemeToggle() {
  const theme = useThemeStore((state) => state.theme);
  const toggleTheme = useThemeStore((state) => state.toggleTheme);

  return (
    <button onClick={toggleTheme}>
      Tema: {theme}
    </button>
  );
}

export default ThemeToggle;
