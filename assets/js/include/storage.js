
const STORAGE_PREFIX = "mdhtml2.";

export function getSetting(key, fallback) {
	try {
		const value = localStorage.getItem(STORAGE_PREFIX + key);
		return value === null ? fallback : JSON.parse(value);
	} catch {
		return fallback;
	}
}

export function setSetting(key, value) {
	try {
		localStorage.setItem(
			STORAGE_PREFIX + key,
			JSON.stringify(value)
		);
	} catch (error) {
		console.warn("Nie udało się zapisać ustawienia:", error);
	}
}
