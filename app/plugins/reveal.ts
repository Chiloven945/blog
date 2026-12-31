import { prefersReducedMotion } from "~/composables/useMotionPreference";

export default defineNuxtPlugin(({ vueApp }) => {
    let observer: IntersectionObserver | undefined;

    function onIntersection(entries: IntersectionObserverEntry[], source: IntersectionObserver) {
        for (const { isIntersecting, target, boundingClientRect } of entries) {
            if (isIntersecting) {
                if (!target.closest("[data-replay]")) {
                    source.unobserve(target);
                }
                target.classList.add("is-revealed");
            } else {
                target.classList.remove("is-revealed");
                target.classList.add("is-queued");
                target.classList.toggle("from-above", boundingClientRect.bottom < 0);
            }
        }
    }

    vueApp.directive<HTMLElement, number | undefined>("reveal", {
        mounted(el, { value }) {
            if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
                return;
            }

            if (value) {
                el.style.setProperty("--reveal-delay", `${Math.min(value, 180)}ms`);
            }

            observer ??= new IntersectionObserver(onIntersection, { rootMargin: "48px 0px" });
            observer.observe(el);
        },
        unmounted(el) {
            observer?.unobserve(el);
        },
    });
});
