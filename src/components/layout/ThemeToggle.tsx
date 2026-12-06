import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle = () => {
	const [theme, setTheme] = useState("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		// BaseLayout ya aplicó el tema antes de pintar; aquí solo se lee.
		setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
	}, []);

	const toggleTheme = () => {
		const newTheme = theme === "dark" ? "light" : "dark";
		setTheme(newTheme);
		localStorage.setItem("theme", newTheme);
		document.documentElement.classList.toggle("dark", newTheme === "dark");
		document.documentElement.classList.toggle("light", newTheme === "light");
	};

	if (!mounted) return null;

	return (
		<button
			onClick={toggleTheme}
			className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition cursor-pointer"
			aria-label={theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"}
		>
			{theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
		</button>
	);
};
