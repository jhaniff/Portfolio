import styled, { css } from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useCallback } from "react";

export const Page = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  padding: var(--space-5) 0 var(--space-7);
`;

export const Section = styled(motion.section)`
  width: min(var(--content-width), 100%);
  margin: 0 auto;
  scroll-margin-top: var(--nav-offset);
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-width: 44rem;
`;

/** Mono "// label" eyebrow with an index number, e.g. 01 // about */
export const Eyebrow = ({ index, children, className }) => (
  <EyebrowText className={className}>
    {index && <span className="idx">{index}</span>}
    <span className="slash">{"//"}</span>
    {children}
  </EyebrowText>
);

const EyebrowText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6ch;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: lowercase;
  color: var(--color-accent-text);

  .idx {
    color: var(--color-faint);
  }

  .slash {
    color: var(--color-faint);
  }
`;

export const SectionTitle = styled.h2`
  font-size: var(--text-3xl);
  line-height: 1.1;
  font-weight: 650;
  letter-spacing: -0.03em;
  text-wrap: balance;

  .mono {
    font-family: var(--font-mono);
    font-weight: 500;
    letter-spacing: -0.04em;
    color: var(--color-accent-text);
  }
`;

export const SectionLead = styled.p`
  color: var(--color-muted);
  font-size: var(--text-lg);
  line-height: 1.6;
  text-wrap: pretty;
`;

export const GradientText = styled.span`
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
`;

export const buttonStyles = css`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: 0.7rem 1.25rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-weight: 550;
  font-size: var(--text-sm);
  letter-spacing: 0.01em;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.25s var(--ease-out), background 0.25s ease, border-color 0.25s ease,
    box-shadow 0.25s ease, color 0.25s ease;

  svg {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }
`;

export const primaryFill = css`
  background: var(--color-accent);
  color: var(--color-on-accent);
  box-shadow: 0 0 0 1px rgba(74, 222, 128, 0.4), 0 8px 30px -8px rgba(74, 222, 128, 0.55);

  &:hover {
    transform: translateY(-2px);
    background: #6ee7a0;
    box-shadow: 0 0 0 1px rgba(110, 231, 160, 0.6), 0 12px 36px -8px rgba(74, 222, 128, 0.7);
  }
`;

export const secondaryFill = css`
  color: var(--color-text);
  background: rgba(255, 255, 255, 0.04);
  border-color: var(--color-border-strong);
  backdrop-filter: blur(8px);

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.28);
  }
`;

export const PrimaryLink = styled(Link)`
  ${buttonStyles}
  ${primaryFill}
`;

export const SecondaryLink = styled(Link)`
  ${buttonStyles}
  ${secondaryFill}
`;

export const PrimaryAnchor = styled.a`
  ${buttonStyles}
  ${primaryFill}
`;

export const SecondaryAnchor = styled.a`
  ${buttonStyles}
  ${secondaryFill}
`;

export const SecondaryButton = styled.button`
  ${buttonStyles}
  ${secondaryFill}
`;

/**
 * Card with a pointer-tracking spotlight. Sets --mx/--my on the element so the
 * ::before glow follows the cursor without re-rendering React.
 */
export const useSpotlight = () =>
  useCallback((event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);

export const spotlightStyles = css`
  position: relative;
  isolation: isolate;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    opacity: 0;
    transition: opacity 0.35s ease;
    background: radial-gradient(
      420px circle at var(--mx, 50%) var(--my, 50%),
      rgba(74, 222, 128, 0.11),
      transparent 45%
    );
    pointer-events: none;
  }

  &:hover::before {
    opacity: 1;
  }
`;

export const Card = styled.article`
  ${spotlightStyles}
  padding: clamp(1.4rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  display: grid;
  gap: var(--space-3);
  transition: border-color 0.3s ease, transform 0.3s var(--ease-out);

  &:hover {
    border-color: var(--color-border-strong);
  }
`;

export const ChipList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
`;

export const Chip = styled.li`
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--color-muted);
`;

export const Kbd = styled.kbd`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.5em;
  padding: 0.05rem 0.35rem;
  border-radius: 5px;
  border: 1px solid var(--color-border-strong);
  border-bottom-width: 2px;
  background: rgba(255, 255, 255, 0.05);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  line-height: 1.5;
  color: var(--color-muted);
`;

export const TextLink = styled(Link)`
  color: var(--color-accent-text);
  font-weight: 550;
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  width: fit-content;

  .arrow {
    transition: transform 0.25s var(--ease-out);
  }

  &:hover {
    color: var(--color-text);
  }

  &:hover .arrow {
    transform: translateX(4px);
  }
`;

/**
 * Shared scroll-reveal motion props. Opacity + blur only: a translate would
 * shift the section after a #hash jump and tuck its heading under the navbar.
 */
export const reveal = {
  initial: { opacity: 0, filter: "blur(8px)" },
  whileInView: { opacity: 1, filter: "blur(0px)", transitionEnd: { filter: "none" } },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.15 },
};
