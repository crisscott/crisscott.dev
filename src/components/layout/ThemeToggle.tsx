import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

interface Props {
	/** Texto accesible del botón ("Tema oscuro"); `aria-pressed` indica si está activo. */
	label: string;
}

export const ThemeToggle = ({ label }: Props) => {
	// Oscuro es el predeterminado; BaseLayout ya aplicó el tema real antes de pintar.
	const [dark, setDark] = useState(true);

	useEffect(() => {
		setDark(!document.documentElement.classList.contains("light"));
	}, []);

	const toggle = () => {
		const next = !dark;
		setDark(next);
		try {
			localStorage.setItem("theme", next ? "dark" : "light");
		} catch {}
		document.documentElement.classList.toggle("dark", next);
		document.documentElement.classList.toggle("light", !next);
	};

	// Los íconos se alternan con CSS según la clase de <html>, así no cambian al hidratar.
	return (
		<button
			type="button"
			onClick={toggle}
			aria-pressed={dark}
			aria-label={label}
			title={label}
			className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-text"
		>
			<Sun size={18} aria-hidden="true" className="light:hidden" />
			<Moon size={18} aria-hidden="true" className="hidden light:block" />
		</button>
	);
};
