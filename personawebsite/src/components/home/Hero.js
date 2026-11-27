import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { animate, motion, useInView } from "framer-motion";
import { FiArrowDown, FiCommand, FiDownload } from "react-icons/fi";
import { FaTheaterMasks } from "react-icons/fa";
import {
  SiAppium,
  SiCypress,
  SiDocker,
  SiGit,
  SiJenkins,
  SiJira,
  SiKubernetes,
  SiLinux,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSelenium,
  SiSwift,
  SiTypescript,
} from "react-icons/si";
import { PROFILE, resumeLinkProps } from "../../data";
import { GradientText, Kbd, PrimaryLink, SecondaryAnchor } from "../ui";
import { useSite } from "../SiteContext";
import { isMac } from "../Navbar";
import TestRunner from "./TestRunner";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

/** Decode-style text reveal. Returns the current display string. */
const useScramble = (text, start = true) => {
  const [out, setOut] = useState(text);

  useEffect(() => {
    if (!start || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return undefined;
    }
    let frame = 0;
    let raf = 0;
    const total = 42;
    const tick = () => {
      frame += 1;
      const progress = frame / total;
      setOut(
        text
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            const revealAt = i / text.length;
            return progress > revealAt + 0.12 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      if (frame < total + 8) raf = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, start]);

  return out;
};

const ease = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const Hero = () => {
  const name = useScramble(PROFILE.name);
  const { openPalette } = useSite();
  const [mac, setMac] = useState(false);
  useEffect(() => setMac(isMac()), []);

  return (
    <Wrap id="top">
      <Copy>
        <motion.div {...rise(0)}>
          <StatusPill>
            <span className="dot" aria-hidden="true" />
            Now: {PROFILE.role} at {PROFILE.company}
          </StatusPill>
        </motion.div>

        <Name aria-label={PROFILE.name} {...rise(0.05)}>
          <span aria-hidden="true">{name}</span>
        </Name>

        <Tagline {...rise(0.15)}>
          I build software, <GradientText>and the automation that proves it works.</GradientText>
        </Tagline>

        <Lead {...rise(0.25)}>
          Software engineer with a York University B.Eng. and an ISTQB certification. Full-stack apps in
          TypeScript and React Native, test frameworks in Playwright, Appium, and Selenium, and AI agents
          that triage failing pipelines.
        </Lead>

        <Actions {...rise(0.35)}>
          <PrimaryLink to={{ pathname: "/", hash: "#projects" }}>
            See my work <FiArrowDown aria-hidden="true" />
          </PrimaryLink>
          <SecondaryAnchor {...resumeLinkProps}>
            <FiDownload aria-hidden="true" /> Resume
          </SecondaryAnchor>
          <PaletteHint type="button" onClick={openPalette}>
            or press <Kbd>{mac ? <FiCommand /> : "Ctrl"}</Kbd>
            <Kbd>K</Kbd>
          </PaletteHint>
        </Actions>
      </Copy>

      <RunnerCol
        initial={{ opacity: 0, y: 30, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 1, delay: 0.3, ease }}
      >
        <TestRunner />
      </RunnerCol>
    </Wrap>
  );
};

export default Hero;

/* ---------- Stats ---------- */

const STATS = [
  { value: 90, prefix: "−", suffix: "%", label: "manual regression time", where: "Blaise Transit" },
  { value: 30, prefix: "−", suffix: "%", label: "flaky test failures", where: "Johnson Controls" },
  { value: 40, prefix: "", suffix: "%", label: "faster API responses", where: "yuMeet" },
  { value: 2, prefix: "", suffix: "", label: "app stores shipped to", where: "iOS + Android" },
];

const Counter = ({ value, prefix, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export const Stats = () => (
  <StatsGrid
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.4 }}
    transition={{ duration: 0.7, ease }}
  >
    {STATS.map((s) => (
      <Stat key={s.label}>
        <strong aria-label={`${s.prefix}${s.value}${s.suffix}`}>
          <Counter {...s} />
        </strong>
        <span className="label">{s.label}</span>
        <span className="where">{s.where}</span>
      </Stat>
    ))}
  </StatsGrid>
);

/* ---------- Marquee ---------- */

const TECH = [
  { label: "Playwright", Icon: FaTheaterMasks },
  { label: "Selenium", Icon: SiSelenium },
  { label: "Appium", Icon: SiAppium },
  { label: "Cypress", Icon: SiCypress },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "Java", Icon: SiOpenjdk },
  { label: "Python", Icon: SiPython },
  { label: "React Native", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "PostgreSQL", Icon: SiPostgresql },
  { label: "Redis", Icon: SiRedis },
  { label: "Docker", Icon: SiDocker },
  { label: "Kubernetes", Icon: SiKubernetes },
  { label: "Jenkins", Icon: SiJenkins },
  { label: "Jira", Icon: SiJira },
  { label: "Swift", Icon: SiSwift },
  { label: "Git", Icon: SiGit },
  { label: "Linux", Icon: SiLinux },
];

export const Marquee = () => (
  <MarqueeWrap aria-label="Technologies I work with">
    <ul className="sr-only">
      {TECH.map((t) => (
        <li key={t.label}>{t.label}</li>
      ))}
    </ul>
    <Track aria-hidden="true">
      {[0, 1].map((copy) => (
        <Group key={copy}>
          {TECH.map(({ label, Icon }) => (
            <TechItem key={`${copy}-${label}`}>
              <Icon />
              {label}
            </TechItem>
          ))}
        </Group>
      ))}
    </Track>
  </MarqueeWrap>
);

/* ---------- styles ---------- */

const Wrap = styled.section`
  width: min(var(--content-width), 100%);
  margin: 0 auto;
  padding-top: clamp(3rem, 9vw, 6.5rem);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const Copy = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
  align-items: flex-start;
`;

const StatusPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.35rem 0.85rem 0.35rem 0.7rem;
  border-radius: 999px;
  border: 1px solid rgba(74, 222, 128, 0.25);
  background: rgba(74, 222, 128, 0.07);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--color-accent-text);

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-accent);
    animation: pulse-ring 2s ease-out infinite;
  }
`;

const Name = styled(motion.h1)`
  font-size: var(--text-4xl);
  font-weight: 700;
  letter-spacing: -0.045em;
  line-height: 0.95;
  white-space: nowrap;
  font-feature-settings: "ss01";

  span {
    background: linear-gradient(180deg, #ffffff 30%, #9aa1ab 120%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
`;

const Tagline = styled(motion.p)`
  font-size: clamp(1.35rem, 2.6vw, 1.85rem);
  font-weight: 550;
  line-height: 1.25;
  letter-spacing: -0.02em;
  max-width: 34rem;
  text-wrap: balance;
`;

const Lead = styled(motion.p)`
  color: var(--color-muted);
  font-size: var(--text-md);
  max-width: 34rem;
  line-height: 1.7;
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
`;

const PaletteHint = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-left: var(--space-2);
  background: none;
  border: none;
  font-size: var(--text-xs);
  color: var(--color-faint);
  cursor: pointer;

  svg {
    width: 0.7rem;
    height: 0.7rem;
  }

  &:hover {
    color: var(--color-muted);
  }

  @media (pointer: coarse) {
    display: none;
  }
`;

const RunnerCol = styled(motion.div)`
  perspective: 1200px;
  min-width: 0;
`;

const StatsGrid = styled(motion.div)`
  width: min(var(--content-width), 100%);
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.015);
  overflow: hidden;

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  border-right: 1px solid var(--color-border);

  &:last-child {
    border-right: none;
  }

  strong {
    font-size: clamp(2rem, 4.5vw, 2.85rem);
    font-weight: 650;
    letter-spacing: -0.04em;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .label {
    color: var(--color-text);
    font-size: var(--text-sm);
  }

  .where {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-faint);
  }

  @media (max-width: 820px) {
    &:nth-child(2) {
      border-right: none;
    }
    &:nth-child(-n + 2) {
      border-bottom: 1px solid var(--color-border);
    }
  }
`;

const MarqueeWrap = styled.div`
  width: min(var(--content-width), 100%);
  margin: calc(var(--section-gap) * -0.55) auto 0;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);

  &:hover > div {
    animation-play-state: paused;
  }
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  animation: marquee 45s linear infinite;

  @keyframes marquee {
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Group = styled.div`
  display: flex;
  gap: 2.5rem;
  padding-right: 2.5rem;
`;

const TechItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--color-faint);
  white-space: nowrap;
  transition: color 0.2s ease;

  svg {
    width: 1.1rem;
    height: 1.1rem;
  }

  &:hover {
    color: var(--color-text);
  }
`;
