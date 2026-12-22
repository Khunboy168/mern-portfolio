import { useSpring } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

/** Sets --mx / --my on the element so .spotlight can follow the cursor. */
export function spotlightMove(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Gentle 3-D tilt toward the cursor. */
export function useTilt(max = 6) {
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const onMouseMove = (e) => {
    spotlightMove(e);
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * max);
    ry.set(px * max);
  };
  const onMouseLeave = () => { rx.set(0); ry.set(0); };
  return { style: { rotateX: rx, rotateY: ry, transformPerspective: 900 }, onMouseMove, onMouseLeave };
}
