import { useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { skillGroups, usedIn } from "../../data";
import { Eyebrow, Section, SectionHeader, SectionLead, SectionTitle, reveal } from "../ui";

const DEFAULT_SKILL = "Playwright";

const Skills = () => {
  const [selected, setSelected] = useState(DEFAULT_SKILL);
  const hits = usedIn(selected);

  return (
    <Section id="skills" {...reveal}>
      <SectionHeader>
        <Eyebrow index="05">skills</Eyebrow>
        <SectionTitle>The toolbox.</SectionTitle>
        <SectionLead>Pick any tool to see where I've used it.</SectionLead>
      </SectionHeader>

      <Query aria-live="polite">
        <span className="prompt" aria-hidden="true">
          $
        </span>
        <span className="cmd">grep -r</span> <span className="arg">"{selected}"</span>{" "}
        <span className="cmd">~/career</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={selected}
            className="results"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {hits.length === 0 ? (
              <span className="none">→ no tagged matches. Ask me about it.</span>
            ) : (
              hits.map((hit) =>
                hit.path ? (
                  <Hit key={hit.label} as={Link} to={hit.path} $kind={hit.kind}>
                    {hit.label}
                  </Hit>
                ) : (
                  <Hit key={hit.label} $kind={hit.kind}>
                    {hit.label}
                  </Hit>
                )
              )
            )}
          </motion.span>
        </AnimatePresence>
      </Query>

      <Grid>
        {skillGroups.map((group) => (
          <Group key={group.id}>
            <h3>
              <span className="slash" aria-hidden="true">
                ./
              </span>
              {group.title}
            </h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>
                  <SkillButton
                    type="button"
                    aria-pressed={selected === item}
                    $active={selected === item}
                    onClick={() => setSelected(item)}
                  >
                    {item}
                  </SkillButton>
                </li>
              ))}
            </ul>
          </Group>
        ))}
      </Grid>
    </Section>
  );
};

export default Skills;

const Query = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6ch;
  padding: 0.9rem 1.1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: rgba(10, 12, 15, 0.75);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  min-height: 3.4rem;

  .prompt {
    color: var(--color-accent);
  }

  .cmd {
    color: var(--color-muted);
  }

  .arg {
    color: var(--color-amber);
  }

  .results {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-left: 0.75rem;
  }

  .none {
    color: var(--color-faint);
  }
`;

const Hit = styled.span`
  padding: 0.1rem 0.55rem;
  border-radius: 6px;
  font-size: var(--text-xs);
  border: 1px solid
    ${({ $kind }) => ($kind === "work" ? "rgba(103, 232, 249, 0.35)" : "rgba(167, 139, 250, 0.35)")};
  color: ${({ $kind }) => ($kind === "work" ? "var(--color-cyan)" : "var(--color-violet)")};
  background: ${({ $kind }) => ($kind === "work" ? "rgba(103, 232, 249, 0.07)" : "rgba(167, 139, 250, 0.07)")};

  &[href]:hover {
    text-decoration: underline;
  }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-4);

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

const Group = styled.div`
  padding: var(--space-5);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  display: grid;
  gap: var(--space-4);
  align-content: start;

  h3 {
    font-size: var(--text-md);
    font-weight: 600;
  }

  .slash {
    font-family: var(--font-mono);
    color: var(--color-faint);
    margin-right: 0.2ch;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }
`;

const SkillButton = styled.button`
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  border: 1px solid ${({ $active }) => ($active ? "rgba(74, 222, 128, 0.6)" : "var(--color-border)")};
  background: ${({ $active }) => ($active ? "rgba(74, 222, 128, 0.12)" : "rgba(255, 255, 255, 0.025)")};
  color: ${({ $active }) => ($active ? "var(--color-accent-text)" : "var(--color-muted)")};
  font-size: var(--text-sm);
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
    transform: translateY(-1px);
  }
`;
