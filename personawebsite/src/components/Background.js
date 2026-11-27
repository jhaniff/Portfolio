import { useEffect, useRef } from "react";
import styled from "styled-components";

/**
 * Fixed backdrop: a faint engineering grid, an aurora at the top, and a soft
 * spotlight that follows the pointer (skipped on touch / reduced motion).
 */
const Background = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return undefined;

    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--px", `${event.clientX}px`);
        el.style.setProperty("--py", `${event.clientY}px`);
        el.style.setProperty("--spot", "1");
      });
    };
    const onLeave = () => el.style.setProperty("--spot", "0");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <Root ref={ref} className="site-bg" aria-hidden="true">
      <Grid />
      <GridLit />
      <Aurora />
      <Noise />
    </Root>
  );
};

export default Background;

const Root = styled.div`
  --px: 50vw;
  --py: -200px;
  --spot: 0;
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
`;

const gridLines = `
  linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
  linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)
`;

const Grid = styled.div`
  position: absolute;
  inset: 0;
  background-image: ${gridLines};
  background-size: 56px 56px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, #000 30%, transparent 75%);
`;

const GridLit = styled.div`
  position: absolute;
  inset: 0;
  opacity: var(--spot);
  transition: opacity 0.4s ease;
  background-image: linear-gradient(to right, rgba(74, 222, 128, 0.22) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(74, 222, 128, 0.22) 1px, transparent 1px);
  background-size: 56px 56px;
  mask-image: radial-gradient(260px circle at var(--px) var(--py), #000, transparent 70%);
  -webkit-mask-image: radial-gradient(260px circle at var(--px) var(--py), #000, transparent 70%);
`;

const Aurora = styled.div`
  position: absolute;
  top: -30vh;
  left: 50%;
  width: min(1200px, 140vw);
  height: 70vh;
  transform: translateX(-50%);
  background: radial-gradient(closest-side at 35% 55%, rgba(74, 222, 128, 0.16), transparent 70%),
    radial-gradient(closest-side at 65% 45%, rgba(103, 232, 249, 0.12), transparent 70%),
    radial-gradient(closest-side at 50% 70%, rgba(167, 139, 250, 0.1), transparent 70%);
  filter: blur(40px);
  animation: drift 18s ease-in-out infinite alternate;

  @keyframes drift {
    from {
      transform: translateX(-52%) scale(1);
    }
    to {
      transform: translateX(-48%) scale(1.08);
    }
  }
`;

const Noise = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
`;
