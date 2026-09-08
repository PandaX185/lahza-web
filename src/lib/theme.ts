/**
 * Runs before first paint to apply the persisted theme to <html>, preventing a
 * flash of the wrong mode. Delivered via next/script so it is never rendered
 * by React on the client (React 19 refuses to execute inline scripts rendered
 * inside components). Storage key and logic must stay in sync with
 * src/components/theme/theme-provider.tsx.
 */
export const STORAGE_KEY = "lahza-theme";

export type ThemeMode = "light" | "dark" | "system";

export const themeBootstrapScript = `(function () {
  try {
    var stored = localStorage.getItem(${JSON.stringify(STORAGE_KEY)}) || "system";
    var dark =
      stored === "dark" ||
      (stored === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    var root = document.documentElement;
    root.classList.toggle("dark", !!dark);
    root.style.colorScheme = dark ? "dark" : "light";
  } catch (e) {}
})();`;
