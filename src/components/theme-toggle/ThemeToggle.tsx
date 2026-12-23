import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
        // localStorage.setItem("theme", theme!)
    };

    return (
        <Button
            variant="ghost"
            size="lg"
            aria-label="Toggle theme"
            onClick={toggleTheme}
        >
            {theme === "dark" ? <Sun /> : <Moon />}
        </Button>
    );
};

export default ThemeToggle;