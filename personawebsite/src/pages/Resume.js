import styled from "styled-components";
import { motion } from "framer-motion";
import { FiDownload, FiLinkedin, FiMail, FiPrinter } from "react-icons/fi";
import { PROFILE, credentials, education, experience, projects, resumeLinkProps, skillGroups } from "../data";
import { Eyebrow, PrimaryAnchor, SecondaryAnchor, SecondaryButton } from "../components/ui";

const yuMeet = projects.find((p) => p.id === "yumeet");

/** A web version of the PDF resume, generated from the same data as the site. */
const Resume = () => (
  <Wrap
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
  >
    <Toolbar>
      <div>
        <Eyebrow>resume</Eyebrow>
        <h1>{PROFILE.name}</h1>
        <p className="sub">
          {PROFILE.title} · {PROFILE.location}
        </p>
      </div>
      <div className="actions">
        <PrimaryAnchor {...resumeLinkProps}>
          <FiDownload aria-hidden="true" /> Download PDF
        </PrimaryAnchor>
        <SecondaryButton type="button" onClick={() => window.print()}>
          <FiPrinter aria-hidden="true" /> Print
        </SecondaryButton>
      </div>
    </Toolbar>

    <Paper>
      <Contacts>
        <a href={`mailto:${PROFILE.email}`}>
          <FiMail aria-hidden="true" /> {PROFILE.email}
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
          <FiLinkedin aria-hidden="true" /> linkedin.com/in/joshua-hanif
        </a>
      </Contacts>

      <Block>
        <h2>Experience</h2>
        {experience.map((job) => (
          <Entry key={job.id}>
            <header>
              <div>
                <h3>{job.company}</h3>
                <p className="role">{job.title}</p>
              </div>
              <div className="when">
                <span>{job.dates}</span>
                <span>{job.location}</span>
              </div>
            </header>
            <ul>
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Entry>
        ))}
      </Block>

      <Block>
        <h2>Projects</h2>
        <Entry>
          <header>
            <div>
              <h3>{yuMeet.name} Social App</h3>
              <p className="role">{yuMeet.tech.slice(0, 7).join(", ")}</p>
            </div>
            <div className="when">
              <span>{yuMeet.year}</span>
            </div>
          </header>
          <ul>
            <li>Released a cross-platform social networking app for university students on the App Store and Google Play.</li>
            <li>Architected a microservices backend, deployed with Docker on DigitalOcean Kubernetes with CI/CD pipelines.</li>
            <li>Integrated Redis as an in-memory cache for messages and session data, improving response times by 40%.</li>
            <li>Implemented real-time messaging with WebSockets and BullMQ behind JWT-authenticated REST APIs.</li>
          </ul>
        </Entry>
      </Block>

      <Block>
        <h2>Education</h2>
        <Entry>
          <header>
            <div>
              <h3>{education.school}</h3>
              <p className="role">{education.degree}</p>
            </div>
            <div className="when">
              <span>{education.dates}</span>
              <span>{education.location}</span>
            </div>
          </header>
          <p className="muted">Coursework: {education.coursework.join(" · ")}</p>
        </Entry>
      </Block>

      <Block>
        <h2>Skills & credentials</h2>
        <Skills>
          {skillGroups.map((g) => (
            <div key={g.id}>
              <dt>{g.title}</dt>
              <dd>{g.items.join(", ")}</dd>
            </div>
          ))}
          <div>
            <dt>Credentials</dt>
            <dd>{credentials.map((c) => c.label).join(" · ")}</dd>
          </div>
        </Skills>
      </Block>
    </Paper>

    <Footnote>
      Prefer LinkedIn?{" "}
      <SecondaryAnchor href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
        <FiLinkedin aria-hidden="true" /> View profile
      </SecondaryAnchor>
    </Footnote>
  </Wrap>
);

export default Resume;

const Wrap = styled(motion.div)`
  width: min(56rem, 100%);
  margin: 0 auto;
  padding: clamp(2.5rem, 7vw, 4.5rem) 0 var(--space-6);
  display: grid;
  gap: var(--space-6);

  @media print {
    padding: 0;
  }
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: var(--space-5);

  h1 {
    font-size: clamp(2.2rem, 6vw, 3.4rem);
    font-weight: 700;
    letter-spacing: -0.04em;
    line-height: 1.05;
    margin-top: var(--space-2);
  }

  .sub {
    color: var(--color-muted);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
  }

  @media print {
    .actions {
      display: none;
    }
  }
`;

const Paper = styled.article`
  display: grid;
  gap: var(--space-6);
  padding: clamp(1.5rem, 5vw, 3rem);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  background: var(--color-surface);

  @media print {
    border: none;
    padding: 0;
  }
`;

const Contacts = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  font-size: var(--text-sm);
  color: var(--color-muted);

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  a:hover {
    color: var(--color-text);
  }
`;

const Block = styled.section`
  display: grid;
  gap: var(--space-4);

  h2 {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--color-accent-text);
    padding-bottom: var(--space-2);
    border-bottom: 1px solid var(--color-border);
  }
`;

const Entry = styled.div`
  display: grid;
  gap: var(--space-3);

  header {
    display: flex;
    justify-content: space-between;
    gap: var(--space-4);
    flex-wrap: wrap;
  }

  h3 {
    font-size: var(--text-lg);
    font-weight: 600;
  }

  .role {
    color: var(--color-muted);
    font-size: var(--text-sm);
  }

  .when {
    display: grid;
    justify-items: end;
    font-size: var(--text-sm);
    color: var(--color-faint);

    @media (max-width: 560px) {
      justify-items: start;
    }
  }

  ul {
    display: grid;
    gap: var(--space-2);
    padding-left: 1.1rem;
    list-style: disc;
    color: var(--color-muted);
    font-size: var(--text-sm);
    line-height: 1.65;
  }

  li::marker {
    color: var(--color-accent);
  }

  .muted {
    color: var(--color-muted);
    font-size: var(--text-sm);
  }
`;

const Skills = styled.dl`
  display: grid;
  gap: var(--space-3);
  font-size: var(--text-sm);

  div {
    display: grid;
    grid-template-columns: 11rem 1fr;
    gap: var(--space-3);

    @media (max-width: 560px) {
      grid-template-columns: 1fr;
      gap: 0;
    }
  }

  dt {
    font-weight: 600;
  }

  dd {
    color: var(--color-muted);
  }
`;

const Footnote = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  color: var(--color-muted);
  font-size: var(--text-sm);

  @media print {
    display: none;
  }
`;
