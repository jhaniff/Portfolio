import styled from "styled-components";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../../data";

export const CaseStudyShell = styled.div`
  display: grid;
  gap: clamp(2rem, 5vw, 3rem);
  width: min(58rem, 100%);
  margin: 0 auto;
  padding-top: clamp(2.5rem, 6vw, 4rem);
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  width: fit-content;
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-muted);
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
  }
`;

export const CaseHero = styled(motion.section)`
  position: relative;
  display: grid;
  gap: var(--space-5);
  padding: clamp(1.75rem, 5vw, 3rem);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-strong);
  background: radial-gradient(ellipse 80% 70% at 0% 0%, rgba(74, 222, 128, 0.1), transparent 60%),
    radial-gradient(ellipse 60% 60% at 100% 100%, rgba(103, 232, 249, 0.07), transparent 60%),
    var(--color-surface);
  overflow: hidden;
`;

export const HeroEyebrow = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: 0.06em;
  text-transform: lowercase;
  color: var(--color-accent-text);

  &::before {
    content: "// ";
    color: var(--color-faint);
  }
`;

export const HeroTitle = styled.h1`
  font-size: clamp(2rem, 5vw, 3.25rem);
  font-weight: 650;
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-wrap: balance;
`;

export const HeroSummary = styled.p`
  color: var(--color-muted);
  font-size: var(--text-lg);
  line-height: 1.7;
  max-width: 46rem;
`;

export const HeroMetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13rem, 1fr));
  gap: var(--space-3);
`;

export const HeroMetaCard = styled.div`
  padding: var(--space-4);
  border-radius: var(--radius-md);
  background: rgba(7, 8, 10, 0.5);
  border: 1px solid var(--color-border);
  display: grid;
  gap: var(--space-1);
  align-content: start;

  span {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-faint);
  }

  strong {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-text);
    line-height: 1.5;
  }
`;

export const CaseSection = styled(motion.section)`
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  display: grid;
  gap: var(--space-4);
`;

export const SectionHeading = styled.h2`
  font-size: var(--text-2xl);
  font-weight: 650;
  letter-spacing: -0.025em;
`;

export const SectionSubheading = styled.h3`
  font-size: var(--text-lg);
  font-weight: 500;
  color: var(--color-accent-text);
`;

export const SectionBody = styled.p`
  color: var(--color-muted);
  line-height: 1.75;
`;

export const Checklist = styled.ul`
  display: grid;
  gap: var(--space-3);
  color: var(--color-muted);

  li {
    display: flex;
    gap: var(--space-3);
    align-items: flex-start;
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-sm);
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--color-border);
  }

  svg {
    flex-shrink: 0;
    margin-top: 0.3rem;
    color: var(--color-accent);
  }
`;

export const MetricGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: var(--space-3);
`;

export const MetricCard = styled.div`
  padding: var(--space-5);
  border-radius: var(--radius-md);
  background: rgba(7, 8, 10, 0.5);
  border: 1px solid var(--color-border);
  display: grid;
  gap: var(--space-2);
  align-content: start;

  span {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--color-faint);
  }

  strong {
    font-size: var(--text-xl);
    font-weight: 650;
    letter-spacing: -0.02em;
    line-height: 1.2;
    background: var(--accent-gradient);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  p {
    color: var(--color-muted);
    font-size: var(--text-sm);
    line-height: 1.6;
  }
`;

export const ResourceLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
`;

export const ResourceButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-5);
  border-radius: 999px;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.05);
    border-color: var(--color-border-strong);
  }
`;

/** "Keep reading" links to the other case studies, shown at the end of each one. */
export const MoreCaseStudies = ({ currentId }) => (
  <More aria-label="More case studies">
    <span className="label">keep reading</span>
    <div className="grid">
      {projects
        .filter((p) => p.id !== currentId)
        .map((p) => (
          <Link key={p.id} to={p.deepDivePath}>
            <strong>{p.name}</strong>
            <span>{p.tagline}</span>
            <em aria-hidden="true">→</em>
          </Link>
        ))}
    </div>
  </More>
);

const More = styled.nav`
  display: grid;
  gap: var(--space-3);

  .label {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-faint);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    gap: var(--space-3);
  }

  a {
    position: relative;
    display: grid;
    gap: 0.2rem;
    padding: var(--space-5);
    padding-right: 3rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    transition: border-color 0.25s ease, transform 0.3s var(--ease-out);
  }

  a:hover {
    border-color: rgba(74, 222, 128, 0.35);
    transform: translateY(-2px);
  }

  strong {
    font-weight: 600;
  }

  span {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }

  em {
    position: absolute;
    right: 1.25rem;
    top: 50%;
    transform: translateY(-50%);
    font-style: normal;
    color: var(--color-accent);
  }
`;
