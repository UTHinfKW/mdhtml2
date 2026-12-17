
import { getSetting, setSetting } from "./include/storage.js";

const themes = ["auto", "dark", "gray", "white"];

export function initTheme() {
	const themeButton = document.querySelector("#theme-button");
	const themePanel = document.querySelector("#theme-panel");

	if (!themeButton || !themePanel) return;

	const themeOptions = themePanel.querySelectorAll("[data-theme]");

	function applyTheme(theme) {
		if (!themes.includes(theme)) {
			theme = "auto";
		}

		const stylesheet = document.querySelector("#theme-stylesheet");

		if (stylesheet) {
			stylesheet.href = `../assets/css/${theme}.css`;
		}

		document.documentElement.dataset.theme = theme;

		themeOptions.forEach(button => {
			button.setAttribute(
				"aria-pressed",
				String(button.dataset.theme === theme)
			);
		});
	}

	function closePanel() {
		themePanel.hidden = true;
		themeButton.setAttribute("aria-expanded", "false");
	}

	const savedTheme = getSetting("theme", "auto");

	applyTheme(savedTheme);

	themeButton.addEventListener("click", () => {
		const opening = themePanel.hidden;

		themePanel.hidden = !opening;
		themeButton.setAttribute("aria-expanded", String(opening));
	});

	themeOptions.forEach(button => {
		button.addEventListener("click", () => {
			const theme = button.dataset.theme;

			applyTheme(theme);
			setSetting("theme", theme);

			closePanel();
		});
	});
}
