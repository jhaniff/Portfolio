import { useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import { education, experience } from "../../data";
import { Chip, ChipList, Eyebrow, Section, SectionHeader, SectionLead, SectionTitle, reveal } from "../ui";

/**
 * Experience as an interactive `git log --graph`: pick a commit on the left,
 * read the diff on the right. Stacks into an accordion-free list on mobile.
 */
const Experience = () => {
  const [activeId, setActiveId] = useState(experience[0].id);
  const active = experience.find((job) => job.id === activeId) ?? experience[0];

  const onKeyDown = (event) => {
    const index = experience.findIndex((job) => job.id === activeId);
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % experience.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + experience.length) % experience.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = experience.length - 1;
    else return;
    event.preventDefault();
    setActiveId(experience[next].id);
    document.getElementById(`tab-${experience[next].id}`)?.focus();
  };

  return (
    <Section id="experience" {...reveal}>
      <SectionHeader>
        <Eyebrow index="02">experience</Eyebrow>
        <SectionTitle>
          <span className="mono">git log</span> --career
        </SectionTitle>
        <SectionLead>
          From automating Johnson Controls' security platforms to testing the Government of Canada's next pay
          system at IBM.
        </SectionLead>
      </SectionHeader>

      <Layout>
        <Graph role="tablist" aria-label="Roles" aria-orientation="vertical" onKeyDown={onKeyDown}>
          {experience.map((job) => {
            const selected = job.id === activeId;
            return (
              <Commit
                key={job.id}
                id={`tab-${job.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${job.id}`}
                tabIndex={selected ? 0 : -1}
                $selected={selected}
                onClick={() => setActiveId(job.id)}
              >
                <Node $current={job.current} $selected={selected} aria-hidden="true" />
                <div className="meta">
                  <span className="hash">
                    {job.hash}
                    {job.current && <span className="head"> (HEAD → {job.id})</span>}
                  </span>
                  <span className="company">{job.company}</span>
                  <span className="dates">{job.dates}</span>
                </div>
              </Commit>
            );
          })}
          <Commit as="div" $selected={false} className="edu" aria-hidden="true">
            <Node $root aria-hidden="true" />
            <div className="meta">
              <span className="hash">root</span>
              <span className="company">{education.school}</span>
              <span className="dates">{education.dates}</span>
            </div>
          </Commit>
        </Graph>

        <PanelWrap>
          <AnimatePresence mode="wait">
            <Panel
              key={active.id}
              id={`panel-${active.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${active.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <PanelHead>
                <div>
                  <h3>
                    {active.title} <span className="at">@ {active.company}</span>
                  </h3>
                  <p className="sub">
                    <span>{active.dates}</span>
                    <span className="sep" aria-hidden="true">·</span>
                    <span>
                      <FiMapPin aria-hidden="true" /> {active.location}
                    </span>
                  </p>
                </div>
                <Highlight>
                  <strong>{active.highlight.value}</strong>
                  <span>{active.highlight.label}</span>
                </Highlight>
              </PanelHead>

              <Diff>
                {active.bullets.map((bullet) => (
                  <li key={bullet}>
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </Diff>

              <ChipList aria-label="Tools">
                {active.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </ChipList>
            </Panel>
          </AnimatePresence>
        </PanelWrap>
      </Layout>

      <Edu>
        <div>
          <span className="label">education</span>
          <h3>
            {education.degree} <span className="at">· {education.school}</span>
          </h3>
          <p className="sub">
            {education.dates} · {education.location}
          </p>
        </div>
        <ChipList aria-label="Relevant coursework">
          {education.coursework.map((c) => (
            <Chip key={c}>{c}</Chip>
          ))}
        </ChipList>
      </Edu>
    </Section>
  );
};

export default Experience;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(15rem, 0.8fr) minmax(0, 2fr);
  gap: var(--space-5);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const Graph = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;

  &::before {
    /* branch line */
    content: "";
    position: absolute;
    left: 1.42rem;
    top: 1.6rem;
    bottom: 1.6rem;
    width: 2px;
    background: linear-gradient(180deg, var(--color-accent), rgba(103, 232, 249, 0.6) 60%, rgba(167, 139, 250, 0.5));
    opacity: 0.55;
  }

  @media (max-width: 820px) {
    flex-direction: row;
    overflow-x: auto;
    gap: var(--space-2);
    padding-bottom: var(--space-2);
    scrollbar-width: none;

    &::before {
      display: none;
    }

    .edu {
      display: none;
    }
  }
`;

const Commit = styled.button`
  position: relative;
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid ${({ $selected }) => ($selected ? "var(--color-border-strong)" : "transparent")};
  background: ${({ $selected }) => ($selected ? "rgba(255,255,255,0.04)" : "transparent")};
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }

  &.edu {
    cursor: default;
    opacity: 0.7;
  }

  .meta {
    display: grid;
    gap: 0.05rem;
    min-width: 0;
  }

  .hash {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--color-amber);
  }

  .head {
    color: var(--color-cyan);
  }

  .company {
    font-weight: 600;
    color: ${({ $selected }) => ($selected ? "var(--color-text)" : "var(--color-muted)")};
  }

  .dates {
    font-size: var(--text-xs);
    color: var(--color-faint);
  }

  @media (max-width: 820px) {
    flex: 0 0 auto;
    width: auto;
    border-color: ${({ $selected }) => ($selected ? "var(--color-border-strong)" : "var(--color-border)")};
    padding: 0.7rem 0.9rem;

    .company {
      white-space: nowrap;
    }
  }
`;

const Node = styled.span`
  position: relative;
  z-index: 1;
  flex-shrink: 0;
  width: 0.85rem;
  height: 0.85rem;
  margin-top: 0.2rem;
  border-radius: 50%;
  background: ${({ $selected, $root }) =>
    $root ? "var(--color-violet)" : $selected ? "var(--color-accent)" : "var(--color-background)"};
  border: 2px solid ${({ $root }) => ($root ? "var(--color-violet)" : "var(--color-accent)")};
  box-shadow: ${({ $selected }) => ($selected ? "0 0 0 4px rgba(74,222,128,0.18)" : "none")};
  animation: ${({ $current }) => ($current ? "pulse-ring 2s ease-out infinite" : "none")};

  @media (max-width: 820px) {
    display: none;
  }
`;

const PanelWrap = styled.div`
  min-width: 0;
`;

const Panel = styled(motion.div)`
  display: grid;
  gap: var(--space-5);
  padding: clamp(1.4rem, 3vw, 2rem);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  min-height: 100%;
`;

const PanelHead = styled.div`
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
  align-items: flex-start;

  h3 {
    font-size: var(--text-xl);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  .at {
    color: var(--color-accent-text);
  }

  .sub {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.25rem;
    font-size: var(--text-sm);
    color: var(--color-muted);

    span {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }

    .sep {
      color: var(--color-faint);
    }
  }

  @media (max-width: 560px) {
    flex-direction: column;
  }
`;

const Highlight = styled.div`
  flex-shrink: 0;
  display: grid;
  justify-items: end;
  padding: 0.6rem 0.9rem;
  border-radius: var(--radius-sm);
  background: var(--color-accent-soft);
  border: 1px solid rgba(74, 222, 128, 0.2);
  text-align: right;

  strong {
    font-size: var(--text-2xl);
    line-height: 1.1;
    letter-spacing: -0.03em;
    color: var(--color-accent-text);
  }

  span {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--color-muted);
  }

  @media (max-width: 560px) {
    justify-items: start;
    text-align: left;
  }
`;

const Diff = styled.ul`
  display: grid;
  gap: var(--space-3);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: rgba(74, 222, 128, 0.035);
  border-left: 2px solid rgba(74, 222, 128, 0.45);

  li {
    display: grid;
    grid-template-columns: 1.1rem 1fr;
    color: var(--color-muted);
    line-height: 1.65;
  }

  .plus {
    font-family: var(--font-mono);
    color: var(--color-accent);
  }
`;

const Edu = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-5);
  border-radius: var(--radius-lg);
  border: 1px dashed var(--color-border-strong);

  .label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-violet);
  }

  h3 {
    font-size: var(--text-lg);
    font-weight: 600;
  }

  .at {
    color: var(--color-muted);
    font-weight: 400;
  }

  .sub {
    font-size: var(--text-sm);
    color: var(--color-faint);
  }

  ul {
    max-width: 34rem;
  }
`;
