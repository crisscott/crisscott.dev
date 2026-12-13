import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

interface Link {
	href: string;
	label: string;
}

interface Props {
	links: Link[];
	openLabel: string;
	closeLabel: string;
	navLabel: string;
}

/** Menú desplegable para pantallas angostas. Escape lo cierra y devuelve el foco al botón. */
export const MobileMenu = ({ links, openLabel, closeLabel, navLabel }: Props) => {
	const [open, setOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const panelId = useId();

	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setOpen(false);
				buttonRef.current?.focus();
			}
		};
		const onResize = () => {
			if (window.matchMedia("(min-width: 48rem)").matches) setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		window.addEventListener("resize", onResize);
		return () => {
			document.removeEventListener("keydown", onKey);
			window.removeEventListener("resize", onResize);
		};
	}, [open]);

	return (
		<div className="md:hidden">
			<button
				ref={buttonRef}
				type="button"
				onClick={() => setOpen((value) => !value)}
				aria-expanded={open}
				aria-controls={panelId}
				aria-label={open ? closeLabel : openLabel}
				className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md text-text transition-colors hover:bg-surface-2"
			>
				{open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
			</button>

			<nav
				id={panelId}
				aria-label={navLabel}
				hidden={!open}
				className="absolute inset-x-0 top-full border-y border-border bg-surface"
			>
				<ul className="container-page flex flex-col py-4">
					{links.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								onClick={() => setOpen(false)}
								className="block rounded-md py-3 text-body-lg text-text transition-colors hover:text-link"
							>
								{link.label}
							</a>
						</li>
					))}
				</ul>
			</nav>
		</div>
	);
};
