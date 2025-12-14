import { useRef, useEffect } from 'react';

export const useTilt = (options = { max: 15, perspective: 1000, scale: 1.05 }) => {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        let bounds;

        const handleMouseEnter = () => {
            bounds = element.getBoundingClientRect();
            element.style.transition = 'none';
        };

        const handleMouseMove = (e) => {
            if (!bounds) bounds = element.getBoundingClientRect();

            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;

            const mouseX = e.clientX - centerX;
            const mouseY = e.clientY - centerY;

            const rotateX = ((mouseY / (bounds.height / 2)) * -options.max).toFixed(2);
            const rotateY = ((mouseX / (bounds.width / 2)) * options.max).toFixed(2);

            element.style.transform = `
                perspective(${options.perspective}px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                scale3d(${options.scale}, ${options.scale}, ${options.scale})
            `;
        };

        const handleMouseLeave = () => {
            element.style.transition = 'transform 0.5s cubic-bezier(0.03, 0.98, 0.52, 0.99)';
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        };

        element.addEventListener('mouseenter', handleMouseEnter);
        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mouseenter', handleMouseEnter);
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [options]);

    return ref;
};
