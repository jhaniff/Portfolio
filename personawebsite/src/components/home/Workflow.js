import { useEffect, useRef, useState } from "react";
import styled, { css } from "styled-components";
import { useInView } from "framer-motion";
import { FiAlertTriangle, FiCpu, FiFileText, FiGitPullRequest, FiMonitor, FiTool } from "react-icons/fi";
import { Eyebrow, Section, SectionHeader, SectionLead, SectionTitle, reveal } from "../ui";

const STEPS = [
  {
    icon: FiAlertTriangle,
    tone: "rose",
    title: "Regression run fails",
    body: "A red CI pipeline triggers the workflow automatically.",
    log: "✗ regression suite failed",
  },
  {
    icon: FiFileText,
    tone: "amber",
    title: "Agent reads the logs",
    body: "An AI agent analyzes the failure logs to work out what broke.",
    log: "agent › analyzing failure logs",
  },
  {
    icon: FiMonitor,
    tone: "cyan",
    title: "Debugs with Playwright MCP",
    body: "It drives a real browser through Playwright MCP to debug the failure.",
    log: "mcp › reproducing in browser",
  },
];

const OUTCOMES = [
  {
    icon: FiTool,
    title: "Broken test? Fix it.",
    body: "If the test itself is broken, the agent fixes it in the framework.",
    log: "fix(test): repair broken test",
    tone: "green",
  },
  {
    icon: FiGitPullRequest,
    title: "Real defect? File it.",
    body: "If the feature is broken, the agent files a bug ticket instead.",
    log: "bug: ticket filed for the defect",
    tone: "violet",
  },
];

/** Signature piece from Blaise Transit: how failing regression runs triage themselves. */
const Workflow = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [stage, setStage] = useState(0); // 0..3 (3 = outcome)

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(3);
      return undefined;
    }
    const t = window.setInterval(() => setStage((s) => (s + 1) % 5), 1500);
    return () => window.clearInterval(t);
  }, [inView]);

  const outcome = stage >= 3 ? (stage === 3 ? 0 : 1) : -1;

  return (
    <Section id="workflow" {...reveal}>
      <SectionHeader>
        <Eyebrow index="03">featured workflow</Eyebrow>
        <SectionTitle>Regression failures that triage themselves.</SectionTitle>
        <SectionLead>
          At Blaise Transit I built an AI-driven triage loop that runs whenever the regression pipeline fails.
          Agents analyze the failure, debug it in a real browser, and decide what kind of problem it is.
        </SectionLead>
      </SectionHeader>

      <Board ref={ref}>
        <Badge>
          <FiCpu aria-hidden="true" /> AI agents + Playwright MCP
        </Badge>
        <Flow>
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Step key={step.title} $tone={step.tone} $on={stage === i} $done={stage > i}>
                <div className="top">
                  <span className="icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="n">0{i + 1}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <code>{step.log}</code>
                <Connector $active={stage > i} aria-hidden="true" />
              </Step>
            );
          })}
        </Flow>

        <Fork aria-hidden="true">
          <span>decide</span>
        </Fork>

        <Outcomes>
          {OUTCOMES.map((o, i) => {
            const Icon = o.icon;
            return (
              <Outcome key={o.title} $tone={o.tone} $on={outcome === i}>
                <span className="icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                  <code>{o.log}</code>
                </div>
              </Outcome>
            );
          })}
        </Outcomes>
      </Board>
    </Section>
  );
};

export default Workflow;

const tones = {
  rose: "251, 113, 133",
  amber: "251, 191, 36",
  cyan: "103, 232, 249",
  green: "74, 222, 128",
  violet: "167, 139, 250",
};

const Board = styled.div`
  position: relative;
  padding: clamp(1.25rem, 3vw, 2.25rem);
  padding-top: clamp(2.5rem, 4vw, 3rem);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: radial-gradient(ellipse at 50% 0%, rgba(103, 232, 249, 0.06), transparent 60%),
    repeating-linear-gradient(0deg, transparent 0 23px, rgba(255, 255, 255, 0.025) 23px 24px),
    repeating-linear-gradient(90deg, transparent 0 23px, rgba(255, 255, 255, 0.025) 23px 24px),
    rgba(255, 255, 255, 0.01);
  display: grid;
  gap: var(--space-4);
`;

const Badge = styled.span`
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-elevated);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--color-muted);
  white-space: nowrap;

  svg {
    color: var(--color-cyan);
  }
`;

const Flow = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1.25rem, 3vw, 2.5rem);
  list-style: none;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const cardTone = (tone, on) => css`
  border-color: ${on ? `rgba(${tones[tone]}, 0.55)` : "var(--color-border)"};
  box-shadow: ${on ? `0 0 0 4px rgba(${tones[tone]}, 0.08), 0 20px 50px -20px rgba(${tones[tone]}, 0.45)` : "none"};

  .icon {
    background: rgba(${tones[tone]}, 0.12);
    color: rgb(${tones[tone]});
  }
`;

const Step = styled.li`
  position: relative;
  display: grid;
  gap: var(--space-2);
  align-content: start;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: rgba(12, 14, 18, 0.85);
  transition: border-color 0.4s ease, box-shadow 0.4s ease, opacity 0.4s ease;
  ${({ $tone, $on }) => cardTone($tone, $on)}

  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--space-2);
  }

  .icon {
    display: inline-flex;
    padding: 0.55rem;
    border-radius: 10px;
  }

  .n {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-faint);
  }

  h3 {
    font-size: var(--text-md);
    font-weight: 600;
  }

  p {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }

  code {
    margin-top: var(--space-2);
    font-size: 0.7rem;
    color: ${({ $on, $done }) => ($on || $done ? "var(--color-muted)" : "var(--color-faint)")};
  }
`;

const Connector = styled.span`
  position: absolute;
  top: 50%;
  right: calc(-1 * clamp(1.25rem, 3vw, 2.5rem));
  width: clamp(1.25rem, 3vw, 2.5rem);
  height: 2px;
  background: ${({ $active }) =>
    $active
      ? "linear-gradient(90deg, var(--color-accent), var(--color-cyan))"
      : "repeating-linear-gradient(90deg, var(--color-border-strong) 0 4px, transparent 4px 8px)"};
  transition: background 0.4s ease;

  li:last-child > & {
    display: none;
  }

  @media (max-width: 820px) {
    top: auto;
    bottom: calc(-1 * clamp(1.25rem, 3vw, 2.5rem));
    left: 50%;
    right: auto;
    width: 2px;
    height: clamp(1.25rem, 3vw, 2.5rem);
    background: ${({ $active }) =>
      $active
        ? "var(--color-accent)"
        : "repeating-linear-gradient(180deg, var(--color-border-strong) 0 4px, transparent 4px 8px)"};
  }
`;

const Fork = styled.div`
  position: relative;
  height: 2.5rem;
  display: flex;
  justify-content: center;
  align-items: center;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    background: repeating-linear-gradient(180deg, var(--color-border-strong) 0 4px, transparent 4px 8px);
  }

  span {
    position: relative;
    padding: 0.1rem 0.55rem;
    border-radius: 6px;
    background: var(--color-bg-elevated);
    border: 1px solid var(--color-border-strong);
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-muted);
  }
`;

const Outcomes = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 3vw, 2.5rem);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Outcome = styled.div`
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: rgba(12, 14, 18, 0.85);
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
  ${({ $tone, $on }) => cardTone($tone, $on)}

  .icon {
    flex-shrink: 0;
    display: inline-flex;
    padding: 0.55rem;
    border-radius: 10px;
  }

  h3 {
    font-size: var(--text-md);
    font-weight: 600;
  }

  p {
    font-size: var(--text-sm);
    color: var(--color-muted);
    margin: 0.15rem 0 0.5rem;
  }

  code {
    font-size: 0.7rem;
    color: var(--color-faint);
  }
`;
