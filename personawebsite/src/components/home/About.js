import styled from "styled-components";
import { motion } from "framer-motion";
import { FiAward, FiMapPin, FiShield } from "react-icons/fi";
import { PROFILE, education, profileImageSrc } from "../../data";
import { Eyebrow, Section, SectionHeader, SectionTitle, reveal } from "../ui";

/* Tiny syntax-highlighting helpers for the "joshua.ts" card. */
const K = ({ children }) => <span className="k">{children}</span>;
const S = ({ children }) => <span className="s">{children}</span>;
const P = ({ children }) => <span className="p">{children}</span>;
const C = ({ children }) => <span className="c">{children}</span>;

const About = () => (
  <Section id="about" {...reveal}>
    <SectionHeader>
      <Eyebrow index="01">about</Eyebrow>
      <SectionTitle>Engineer first. Quality is how I prove it.</SectionTitle>
    </SectionHeader>

    <Grid>
      <Portrait
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <img
          src={profileImageSrc}
          alt="Joshua Hanif standing on a bridge with a city skyline lit up at night"
          width={540}
          height={720}
          loading="lazy"
          decoding="async"
        />
        <PortraitTag className="tl">
          <FiMapPin aria-hidden="true" /> {PROFILE.location}
        </PortraitTag>
        <PortraitTag className="br">
          <span className="dot" aria-hidden="true" /> open to SWE roles
        </PortraitTag>
      </Portrait>

      <Right>
        <Prose>
          <p>
            I'm a software engineer who graduated from York University's Honours Software Engineering
            program in December 2025. Today I'm a <strong>Software QA Engineer at IBM</strong>, on a
            Government of Canada pay modernization engagement that is testing the system that replaces the
            federal Phoenix pay platform. I automate payroll regression in Selenium and Java and work defects
            through Jira with an Agile QA team.
          </p>
          <p>
            Before IBM, I built a Playwright and Appium framework at <strong>Blaise Transit</strong> that cut
            manual regression by 90%, plus an AI-driven workflow where agents triage failed pipeline runs on
            their own. At <strong>Johnson Controls</strong> I wrote Java automation across security devices,
            web portals, and mobile apps. On my own time I build full-stack products like{" "}
            <strong>yuMeet</strong>, which shipped to both app stores.
          </p>
          <p>
            Shipping a feature and proving it works are the same job to me. I'm looking for software
            engineering roles where both matter.
          </p>
        </Prose>

        <Code aria-label="Quick facts about Joshua, written as a TypeScript object">
          <CodeHeader aria-hidden="true">
            <span className="file">joshua.ts</span>
            <span className="lang">TS</span>
          </CodeHeader>
          <pre>
            <code>
              <K>export const</K> joshua <P>=</P> <P>{"{"}</P>
              {"\n  "}role<P>:</P> <S>"{PROFILE.role} @ {PROFILE.company}"</S>
              <P>,</P>
              {"\n  "}education<P>:</P> <S>"B.Eng. Software Eng. @ York U"</S>
              <P>,</P> <C>{`// ${education.dates}`}</C>
              {"\n  "}certified<P>:</P> <P>[</P>
              <S>"ISTQB Certified Tester"</S>
              <P>],</P>
              {"\n  "}clearance<P>:</P> <S>"GoC Reliability Status"</S>
              <P>,</P>
              {"\n  "}focus<P>:</P> <P>[</P>
              <S>"test automation"</S>
              <P>,</P> <S>"full-stack"</S>
              <P>,</P> <S>"AI-assisted QA"</S>
              <P>],</P>
              {"\n  "}openTo<P>:</P> <K>true</K>
              <P>,</P>
              {"\n"}
              <P>{"}"}</P> <K>satisfies</K> <span className="t">Engineer</span>
              <P>;</P>
            </code>
          </pre>
        </Code>

        <Badges>
          <Badge>
            <FiAward aria-hidden="true" />
            <div>
              <strong>ISTQB Certified Tester</strong>
              <span>IBM Quality Engineering track</span>
            </div>
          </Badge>
          <Badge>
            <FiShield aria-hidden="true" />
            <div>
              <strong>Reliability Status</strong>
              <span>Government of Canada · 2026</span>
            </div>
          </Badge>
        </Badges>
      </Right>
    </Grid>
  </Section>
);

export default About;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Portrait = styled(motion.figure)`
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border-strong);
  aspect-ratio: 4 / 5;
  max-height: 36rem;
  position: sticky;
  top: calc(var(--nav-offset) + 1rem);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 30%;
    filter: saturate(0.9) contrast(1.05);
    transition: transform 1.2s var(--ease-out), filter 0.6s ease;
  }

  &:hover img {
    transform: scale(1.03);
    filter: saturate(1.05) contrast(1.05);
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 55%, rgba(7, 8, 10, 0.7));
    pointer-events: none;
  }

  @media (max-width: 900px) {
    position: relative;
    top: 0;
    max-width: 26rem;
    width: 100%;
    margin: 0 auto;
  }
`;

const PortraitTag = styled.span`
  position: absolute;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  background: rgba(7, 8, 10, 0.7);
  border: 1px solid var(--color-border-strong);
  backdrop-filter: blur(8px);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--color-text);

  &.tl {
    top: 0.9rem;
    left: 0.9rem;
  }

  &.br {
    right: 0.9rem;
    bottom: 0.9rem;
  }

  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
    animation: pulse-ring 2s ease-out infinite;
  }
`;

const Right = styled.div`
  display: grid;
  gap: var(--space-5);
  min-width: 0;
`;

const Prose = styled.div`
  display: grid;
  gap: var(--space-4);
  color: var(--color-muted);
  font-size: var(--text-lg);
  line-height: 1.7;

  strong {
    color: var(--color-text);
    font-weight: 550;
  }
`;

const Code = styled.figure`
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: rgba(10, 12, 15, 0.7);
  overflow: hidden;

  pre {
    padding: 1rem 1.15rem;
    overflow-x: auto;
    font-size: clamp(0.72rem, 1.2vw, 0.82rem);
    line-height: 1.8;
    color: var(--color-text);
  }

  .k {
    color: var(--color-violet);
  }
  .s {
    color: var(--color-accent-text);
  }
  .p {
    color: var(--color-faint);
  }
  .c {
    color: #5c636d;
    font-style: italic;
  }
  .t {
    color: var(--color-cyan);
  }
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 1rem;
  border-bottom: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--color-faint);

  .file {
    color: var(--color-muted);
  }

  .lang {
    padding: 0 0.35rem;
    border-radius: 4px;
    background: rgba(103, 232, 249, 0.12);
    color: var(--color-cyan);
  }
`;

const Badges = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const Badge = styled.div`
  display: flex;
  gap: var(--space-3);
  align-items: center;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  > svg {
    flex-shrink: 0;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0.5rem;
    border-radius: 10px;
    background: var(--color-accent-soft);
    color: var(--color-accent);
  }

  div {
    display: grid;
  }

  strong {
    font-size: var(--text-sm);
    font-weight: 600;
  }

  span {
    font-size: var(--text-xs);
    color: var(--color-muted);
  }
`;
