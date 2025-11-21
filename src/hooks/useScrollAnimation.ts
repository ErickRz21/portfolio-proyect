import { useEffect, useRef } from "react";
import anime from "animejs";

interface ScrollAnimationOptions {
    threshold?: number;
    translateY?: number;
    translateX?: number;
    opacity?: [number, number];
    scale?: [number, number];
    rotate?: string;
    duration?: number;
    delay?: number;
    easing?: string;
    once?: boolean;
}

export const useScrollAnimation = <T extends HTMLElement = HTMLElement>(
    options: ScrollAnimationOptions = {}
) => {
    const elementRef = useRef<T>(null);
    const hasAnimated = useRef(false);

    const {
        threshold = 0.1,
        translateY = 50,
        translateX = 0,
        opacity = [0, 1],
        scale,
        rotate,
        duration = 800,
        delay = 0,
        easing = "easeOutExpo",
        once = true,
    } = options;

    useEffect(() => {
        const element = elementRef.current;
        if (!element) {
            return;
        }

        // Check if element is already in viewport on mount
        const rect = element.getBoundingClientRect();
        const isInitiallyVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isInitiallyVisible) {
            // Show element immediately without animation
            element.style.opacity = String(opacity[1]);
            element.style.transform = 'translateY(0px) translateX(0px)';
            hasAnimated.current = true; // Mark as animated so it won't animate later
        } else {
            // Set initial hidden state for elements not yet visible
            element.style.opacity = String(opacity[0]);
            element.style.transform = `translateY(${translateY}px) translateX(${translateX}px)${scale ? ` scale(${scale[0]})` : ''}${rotate ? ` rotate(0deg)` : ''}`;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && (!once || !hasAnimated.current)) {
                        hasAnimated.current = true;

                        anime({
                            targets: element,
                            opacity: opacity[1],
                            translateY: 0,
                            translateX: 0,
                            ...(scale && { scale: scale[1] }),
                            ...(rotate && { rotate: rotate }),
                            duration,
                            delay,
                            easing,
                        });
                    }
                });
            },
            {
                threshold,
                rootMargin: '0px 0px 100px 0px' // Trigger 100px before element enters viewport
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [
        threshold,
        translateY,
        translateX,
        opacity,
        scale,
        rotate,
        duration,
        delay,
        easing,
        once,
    ]);

    return elementRef;
};
