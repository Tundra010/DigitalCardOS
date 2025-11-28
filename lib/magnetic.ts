export function applyMagneticEffect(element: HTMLElement) {
  const strength = 25;

  const handleMouseMove = (e: MouseEvent) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);

    element.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
  };

  const resetPosition = () => {
    element.style.transform = "translate(0px, 0px)";
  };

  element.addEventListener("mousemove", handleMouseMove);
  element.addEventListener("mouseleave", resetPosition);

  return () => {
    element.removeEventListener("mousemove", handleMouseMove);
    element.removeEventListener("mouseleave", resetPosition);
  };
}
