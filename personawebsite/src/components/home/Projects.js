import styled from "styled-components";
import { motion } from "framer-motion";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { projects } from "../../data";
import {
  Chip,
  ChipList,
  Eyebrow,
  Section,
  SectionHeader,
  SectionLead,
  SectionTitle,
  reveal,
  spotlightStyles,
  useSpotlight,
} from "../ui";

/** Little architecture sketch for the featured yuMeet card. */
const YuMeetDiagram = () => (
  <Diagram aria-hidden="true">
    <div className="row">
      <span className="node client">iOS</span>
      <span className="node client">Android</span>
    </div>
    <span className="wire">WebSockets · REST + JWT</span>
    <div className="row">
      <span className="node svc">auth</span>
      <span className="node svc">profiles</span>
      <span className="node svc">events</span>
      <span className="node svc">messaging</span>
    </div>
    <span className="wire">BullMQ</span>
    <div className="row">
      <span className="node data">Redis</span>
      <span className="node data">PostgreSQL</span>
    </div>
    <span className="k8s">Docker · DigitalOcean Kubernetes · CI/CD</span>
  </Diagram>
);

const ProjectCard = ({ project, index }) => {
  const onMove = useSpotlight();
  return (
    <CardLink
      to={project.deepDivePath}
      onMouseMove={onMove}
      $featured={project.featured}
    >
      <motion.div
        className="inner"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="content">
          <Top>
            <span className="idx">0{index + 1}</span>
            <span className="year">{project.year}</span>
            <FiArrowUpRight className="go" aria-hidden="true" />
          </Top>
          <h3>{project.name}</h3>
          <p className="tagline">{project.tagline}</p>
          <p className="body">{project.featured ? project.solution : project.problem}</p>

          {project.badges && (
            <Stores>
              <span>
                <FaApple aria-hidden="true" /> App Store
              </span>
              <span>
                <FaGooglePlay aria-hidden="true" /> Google Play
              </span>
            </Stores>
          )}

          <Metric>
            <strong>{project.metric.value}</strong>
            <span>{project.metric.label}</span>
          </Metric>

          <ChipList>
            {project.tech.slice(0, project.featured ? 10 : 5).map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </ChipList>
          <span className="cta">
            Read the case study <span aria-hidden="true">→</span>
          </span>
        </div>
        {project.featured && <YuMeetDiagram />}
      </motion.div>
    </CardLink>
  );
};

const Projects = () => (
  <Section id="projects" {...reveal}>
    <SectionHeader>
      <Eyebrow index="04">projects</Eyebrow>
      <SectionTitle>Things I've built end to end.</SectionTitle>
      <SectionLead>
        Each one has a deep dive covering the problem, the architecture, and what I'd do differently.
      </SectionLead>
    </SectionHeader>

    <Grid>
      {projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} index={index} />
      ))}
    </Grid>
  </Section>
);

export default Projects;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const CardLink = styled(Link)`
  ${spotlightStyles}
  display: block;
  grid-column: ${({ $featured }) => ($featured ? "1 / -1" : "auto")};
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  transition: border-color 0.3s ease, transform 0.4s var(--ease-out);

  &:hover {
    border-color: rgba(74, 222, 128, 0.35);
    transform: translateY(-4px);
  }

  .inner {
    height: 100%;
    display: grid;
    grid-template-columns: ${({ $featured }) => ($featured ? "minmax(0, 1.1fr) minmax(0, 1fr)" : "1fr")};
    gap: var(--space-6);
    padding: clamp(1.5rem, 3.5vw, 2.25rem);

    @media (max-width: 900px) {
      grid-template-columns: 1fr;
    }
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: var(--space-3);
    min-width: 0;
  }

  h3 {
    font-size: ${({ $featured }) => ($featured ? "clamp(1.8rem, 4vw, 2.6rem)" : "var(--text-2xl)")};
    font-weight: 650;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .tagline {
    color: var(--color-accent-text);
    font-weight: 500;
  }

  .body {
    color: var(--color-muted);
    font-size: var(--text-sm);
    line-height: 1.7;
  }

  .cta {
    margin-top: auto;
    padding-top: var(--space-2);
    font-size: var(--text-sm);
    font-weight: 550;
    color: var(--color-text);

    span {
      display: inline-block;
      transition: transform 0.25s var(--ease-out);
    }
  }

  &:hover .cta span {
    transform: translateX(4px);
  }

  .go {
    transition: transform 0.3s var(--ease-out), color 0.3s ease;
  }

  &:hover .go {
    transform: translate(3px, -3px);
    color: var(--color-accent);
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-faint);

  .idx {
    color: var(--color-accent-text);
  }

  .go {
    margin-left: auto;
    width: 1.2rem;
    height: 1.2rem;
    color: var(--color-muted);
  }
`;

const Stores = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem 0.7rem;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid var(--color-border);
    font-size: var(--text-xs);
    font-weight: 500;
  }
`;

const Metric = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding: var(--space-3) 0;
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);

  strong {
    font-size: var(--text-2xl);
    font-weight: 650;
    letter-spacing: -0.03em;
    background: var(--accent-gradient);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  span {
    font-size: var(--text-sm);
    color: var(--color-muted);
  }
`;

const Diagram = styled.div`
  align-self: center;
  display: grid;
  justify-items: center;
  gap: 0.6rem;
  padding: var(--space-5);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: repeating-linear-gradient(0deg, transparent 0 19px, rgba(255, 255, 255, 0.03) 19px 20px),
    repeating-linear-gradient(90deg, transparent 0 19px, rgba(255, 255, 255, 0.03) 19px 20px), rgba(7, 8, 10, 0.6);
  font-family: var(--font-mono);
  font-size: 0.72rem;

  .row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  .node {
    padding: 0.4rem 0.75rem;
    border-radius: 8px;
    border: 1px solid;
  }

  .client {
    color: var(--color-cyan);
    border-color: rgba(103, 232, 249, 0.35);
    background: rgba(103, 232, 249, 0.07);
  }

  .svc {
    color: var(--color-accent-text);
    border-color: rgba(74, 222, 128, 0.35);
    background: rgba(74, 222, 128, 0.07);
  }

  .data {
    color: var(--color-violet);
    border-color: rgba(167, 139, 250, 0.35);
    background: rgba(167, 139, 250, 0.07);
  }

  .wire {
    position: relative;
    padding: 0.9rem 0;
    color: var(--color-faint);
    font-size: 0.65rem;

    &::before,
    &::after {
      content: "";
      position: absolute;
      left: 50%;
      width: 1px;
      height: 0.7rem;
      background: var(--color-border-strong);
    }

    &::before {
      top: 0;
    }

    &::after {
      bottom: 0;
    }
  }

  .k8s {
    margin-top: 0.6rem;
    padding: 0.35rem 0.75rem;
    border-radius: 999px;
    border: 1px dashed var(--color-border-strong);
    color: var(--color-muted);
    font-size: 0.65rem;
    text-align: center;
  }
`;
