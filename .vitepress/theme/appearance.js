import { useData } from "vitepress";
import { nextTick, provide } from "vue";
import { prefersReducedMotion } from "./scroll.js";

const SWITCHING = "theme-switching";

export function useAppearanceReveal() {
  const { isDark } = useData();

  provide("toggle-appearance", async (event) => {
    const root = document.documentElement;
    if (root.classList.contains(SWITCHING)) return;
    if (!document.startViewTransition || prefersReducedMotion()) {
      isDark.value = !isDark.value;
      return;
    }

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y),
    );
    root.style.setProperty("--theme-origin", `${x}px ${y}px`);
    root.style.setProperty("--theme-radius", `${Math.ceil(radius)}px`);
    root.classList.add(SWITCHING);

    try {
      await document.startViewTransition(async () => {
        isDark.value = !isDark.value;
        await nextTick();
      }).finished;
    } finally {
      root.classList.remove(SWITCHING);
      root.style.removeProperty("--theme-origin");
      root.style.removeProperty("--theme-radius");
    }
  });
}
