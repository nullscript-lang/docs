import { onContentUpdated } from "vitepress";
import { onBeforeUnmount } from "vue";
import { prefersReducedMotion } from "./scroll.js";

export function useReveal() {
  let observer;

  onContentUpdated(() => {
    observer?.disconnect();
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

    observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting && boundingClientRect.top >= 0) continue;
          target.dataset.revealState = "shown";
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const target of document.querySelectorAll("[data-reveal]")) {
      if (target.dataset.revealState) continue;
      if (target.getBoundingClientRect().top <= innerHeight) continue;
      target.dataset.revealState = "waiting";
      observer.observe(target);
    }
  });

  onBeforeUnmount(() => observer?.disconnect());
}
