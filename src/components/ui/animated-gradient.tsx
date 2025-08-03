export function AnimatedGradient() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 animate-gradient-xy bg-[length:200%_200%] bg-[linear-gradient(-45deg,hsl(var(--background)),hsl(var(--primary)/20),hsl(var(--accent)/20),hsl(var(--background)))]"
    />
  );
}
