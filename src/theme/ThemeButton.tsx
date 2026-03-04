import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const ThemeButton = () => {
  const { theme, setTheme } = useTheme();

  return (
    <button className="relative size-6">
      {theme === "light" && (
        <Sun
          onClick={() => setTheme("dark")}
          className="size-full scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 cursor-pointer"
        />
      )}
      {theme === "dark" && (
        <Moon
          onClick={() => setTheme("light")}
          className=" size-full scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0  cursor-pointer"
        />
      )}
    </button>
  );
};

export default ThemeButton;
