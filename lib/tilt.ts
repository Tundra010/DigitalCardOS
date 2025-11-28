type TiltOptions = {
  depth?: number;
};

export function apply3DTilt(element: HTMLElement, options: TiltOptions = {}) {
  const depth = options.depth ?? 30;

  const isMobile = () => window.innerWidth < 768;

  if (isMobile()) {
    element.style.transform = "none";
    return;
  }

  const handleResize = () => {
    if (isMobile()) {
      element.style.transform = "none";
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    const rotateX = (+y / depth).toFixed(2);
    const rotateY = (-x / depth).toFixed(2);

    element.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.04)
    `;
  };

  const resetTilt = () => {
    element.style.transition = "transform 300ms ease-out";
    element.style.transform = `
      perspective(1000px)
      scale(1)
      rotateX(0deg)
      rotateY(0deg)
    `;
  };

  element.addEventListener("mousemove", handleMouseMove);
  element.addEventListener("mouseleave", resetTilt);
  window.addEventListener("resize", handleResize);

  return () => {
    element.removeEventListener("mousemove", handleMouseMove);
    element.removeEventListener("mouseleave", resetTilt);
    window.removeEventListener("resize", handleResize);
  };
}
