import React, { useState, useEffect } from 'react';

// Fix: Define a custom type for the options to include the non-standard `triggerOnce` property.
// This resolves errors where `triggerOnce` was used with the standard `IntersectionObserverInit` type.
interface UseOnScreenOptions extends IntersectionObserverInit {
  triggerOnce?: boolean;
}

export const useOnScreen = (ref: React.RefObject<HTMLElement>, options: UseOnScreenOptions = { threshold: 0.1, triggerOnce: true }): boolean => {
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIntersecting(true);
                if (options.triggerOnce) {
                    observer.unobserve(entry.target);
                }
            }
        }, { threshold: options.threshold as number, rootMargin: '0px 0px -50px 0px' });

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(ref.current);
            }
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [ref, options.threshold, options.triggerOnce]);

    return isIntersecting;
};
