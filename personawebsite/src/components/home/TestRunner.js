import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useInView } from "framer-motion";
import { FiRotateCcw } from "react-icons/fi";
import { heroSpecs } from "../../data";

const COMMAND = "npx playwright test joshua.spec.ts";
const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const TOTAL_MS = heroSpecs.reduce((sum, s) => sum + s.ms, 0);
const DONE = heroSpecs.length * 2;

const formatMs = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${ms}ms`);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A fake-but-true Playwright run in the hero: each "test" is a line from the
 * resume. Steps: type the command → for each spec, run (spinner) then pass.
 */
const TestRunner = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(-1); // -1 = typing; 0..DONE-1 = specs; DONE = finished
  const [frame, setFrame] = useState(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setTyped(COMMAND.length);
      setStep(DONE);
    }
  }, []);

  // Typing the command.
  useEffect(() => {
    if (!inView || step !== -1) return undefined;
    if (typed < COMMAND.length) {
      const t = window.setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 500 : 28 + Math.random() * 40);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setStep(0), 450);
    return () => window.clearTimeout(t);
  }, [inView, typed, step, runId]);

  // Advance specs: even step = running, odd step = passed.
  useEffect(() => {
    if (step < 0 || step >= DONE) return undefined;
    const running = step % 2 === 0;
    const spec = heroSpecs[Math.floor(step / 2)];
    const delay = running ? 260 + Math.min(spec.ms, 1600) * 0.35 : 110;
    const t = window.setTimeout(() => setStep((s) => s + 1), delay);
    return () => window.clearTimeout(t);
  }, [step]);

  // Spinner frames while something is running.
  useEffect(() => {
    if (step < 0 || step >= DONE) return undefined;
    const t = window.setInterval(() => setFrame((f) => (f + 1) % SPINNER.length), 80);
    return () => window.clearInterval(t);
  }, [step]);

  const rerun = () => {
    setTyped(0);
    setStep(-1);
    setRunId((n) => n + 1);
  };

  const visibleSpecs = step < 0 ? 0 : Math.min(heroSpecs.length, Math.floor(step / 2) + 1);
  const passedCount = step < 0 ? 0 : Math.floor((step + 1) / 2);
  const finished = step >= DONE;

  return (
    <Window ref={ref}>
      <TitleBar>
        <Dots aria-hidden="true">
          <i />
          <i />
          <i />
        </Dots>
        <span className="title">joshua.spec.ts — zsh</span>
        {finished ? (
          <Rerun type="button" onClick={rerun} aria-label="Replay the test run animation">
            <FiRotateCcw aria-hidden="true" /> rerun
          </Rerun>
        ) : (
          <span className="placeholder" />
        )}
      </TitleBar>

      {/* Screen readers get the plain list; the animation is decorative. */}
      <ul className="sr-only">
        {heroSpecs.map((s) => (
          <li key={s.title}>{`Test passed: ${s.title}`}</li>
        ))}
      </ul>

      <Body aria-hidden="true">
        <Line>
          <span className="path">~/joshua</span> <span className="branch">git:(main)</span>{" "}
          <span className="prompt">❯</span> <span className="cmd">{COMMAND.slice(0, typed)}</span>
          {step === -1 && <Caret />}
        </Line>

        {step >= 0 && (
          <Line className="muted gap">
            Running {heroSpecs.length} tests using 4 workers
          </Line>
        )}

        {heroSpecs.slice(0, visibleSpecs).map((spec, i) => {
          const passed = i < passedCount;
          return (
            <SpecLine key={spec.title} $passed={passed}>
              <span className="icon">{passed ? "✓" : SPINNER[frame]}</span>
              <span className="num">{i + 1}</span>
              <span className="text">
                <span className="suite">[{spec.suite}]</span> › {spec.title}
                {passed && <span className="ms"> ({formatMs(spec.ms)})</span>}
              </span>
            </SpecLine>
          );
        })}

        {finished && (
          <>
            <Line className="summary">
              <span className="pass">{heroSpecs.length} passed</span>{" "}
              <span className="muted">({formatMs(TOTAL_MS)})</span>
            </Line>
            <Line>
              <span className="path">~/joshua</span> <span className="branch">git:(main)</span>{" "}
              <span className="prompt">❯</span> <Caret />
            </Line>
          </>
        )}
      </Body>
    </Window>
  );
};

export default TestRunner;

const Window = styled.div`
  position: relative;
  border-radius: 14px;
  background: rgba(10, 12, 15, 0.82);
  border: 1px solid var(--color-border-strong);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4), 0 40px 120px -30px rgba(74, 222, 128, 0.25),
    0 30px 60px -30px rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(12px);
  overflow: hidden;
  font-family: var(--font-mono);
  font-size: clamp(0.7rem, 1.05vw, 0.8rem);
  line-height: 1.75;

  &::after {
    /* subtle top sheen */
    content: "";
    position: absolute;
    inset: 0 0 auto;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.25), transparent);
  }
`;

const TitleBar = styled.div`
  display: grid;
  grid-template-columns: 5rem 1fr 5rem;
  align-items: center;
  padding: 0.6rem 0.9rem;
  border-bottom: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.025);
  color: var(--color-faint);
  font-size: 0.72rem;

  .title {
    text-align: center;
  }
`;

const Dots = styled.div`
  display: flex;
  gap: 6px;

  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #2a2e35;
  }

  i:nth-child(1) {
    background: #ff5f57;
  }
  i:nth-child(2) {
    background: #febc2e;
  }
  i:nth-child(3) {
    background: #28c840;
  }
`;

const Rerun = styled.button`
  justify-self: end;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.1rem 0.5rem;
  border-radius: 6px;
  border: 1px solid var(--color-border);
  background: transparent;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  cursor: pointer;

  &:hover {
    color: var(--color-accent-text);
    border-color: rgba(74, 222, 128, 0.4);
  }
`;

const Body = styled.div`
  padding: 1rem 1.1rem 1.2rem;
  min-height: 24.5rem;
  color: var(--color-text);

  .path {
    color: var(--color-cyan);
  }
  .branch {
    color: var(--color-violet);
  }
  .prompt {
    color: var(--color-accent);
  }
  .muted {
    color: var(--color-faint);
  }

  @media (max-width: 520px) {
    min-height: 27rem;
  }
`;

const Line = styled.div`
  white-space: pre-wrap;
  word-break: break-word;

  &.gap {
    margin: 0.35rem 0 0.4rem;
  }

  &.summary {
    margin-top: 0.6rem;
  }

  .pass {
    color: var(--color-accent);
    font-weight: 600;
  }
`;

const SpecLine = styled.div`
  display: grid;
  grid-template-columns: 1.4rem 1.4rem 1fr;
  padding-left: 0.4rem;
  animation: specIn 0.25s ease-out;

  @keyframes specIn {
    from {
      opacity: 0;
      transform: translateX(-4px);
    }
  }

  .icon {
    color: ${({ $passed }) => ($passed ? "var(--color-accent)" : "var(--color-amber)")};
  }
  .num {
    color: var(--color-faint);
  }
  .text {
    color: ${({ $passed }) => ($passed ? "var(--color-text)" : "var(--color-muted)")};
  }
  .suite {
    color: var(--color-faint);
  }
  .ms {
    color: var(--color-faint);
  }
`;

const Caret = styled.span`
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  vertical-align: text-bottom;
  background: var(--color-accent);
  animation: blink 1s steps(1) infinite;
`;
