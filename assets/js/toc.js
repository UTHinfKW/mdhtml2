
import { getSetting, setSetting } from "./include/storage.js";

export function initTOC() {
	const tocButton = document.querySelector("#toc-button");
	const tocPanel = document.querySelector("#toc-panel");
	const tocList = document.querySelector("#toc-list");

	const content = document.querySelector("main");

	if (!tocButton || !tocPanel || !tocList || !content) return;

	// Find document headings
	const headings = content.querySelectorAll("h1, h2, h3, h4, h5, h6");

	// Generate TOC
	headings.forEach((heading, index) => {
		if (!heading.id) {
			heading.id = `section-${index + 1}`;
		}

		const level = Number(heading.tagName.substring(1));

		const item = document.createElement("li");
		item.dataset.level = level;

		const link = document.createElement("a");
		link.href = `#${heading.id}`;
		link.textContent = heading.textContent;

		link.addEventListener("click", () => {
			closePanel();
		});

		item.appendChild(link);
		tocList.appendChild(item);
	});

	function closePanel() {
		tocPanel.hidden = true;
		tocButton.setAttribute("aria-expanded", "false");

		setSetting("tocOpen", false);
	}

	function openPanel() {
		tocPanel.hidden = false;
		tocButton.setAttribute("aria-expanded", "true");

		setSetting("tocOpen", true);
	}

	// Restore previous state
	const savedState = getSetting("tocOpen", false);

	if (savedState) {
		openPanel();
	} else {
		closePanel();
	}

	// Toggle TOC
	tocButton.addEventListener("click", () => {
		if (tocPanel.hidden) {
			openPanel();
		} else {
			closePanel();
		}
	});
}
