// src/hooks/useCursor.js
import { useEffect, useRef } from 'react';

export const useCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      animId = requestAnimationFrame(animateRing);
    };

    const onMouseEnterLink = () => {
      cursor.classList.add('hover');
      ring.classList.add('hover');
    };

    const onMouseLeaveLink = () => {
      cursor.classList.remove('hover');
      ring.classList.remove('hover');
    };

    document.addEventListener('mousemove', onMouseMove);
    animId = requestAnimationFrame(animateRing);

    const addLinkListeners = () => {
      const links = document.querySelectorAll('a, button, [data-cursor="pointer"]');
      links.forEach(link => {
        link.addEventListener('mouseenter', onMouseEnterLink);
        link.addEventListener('mouseleave', onMouseLeaveLink);
      });
    };

    addLinkListeners();
    const observer = new MutationObserver(addLinkListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animId);
      observer.disconnect();
    };
  }, []);

  return { cursorRef, ringRef };
};
