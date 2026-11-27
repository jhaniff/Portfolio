import styled from "styled-components";
import { FiArrowUpRight, FiCopy, FiDownload, FiMail } from "react-icons/fi";
import { PROFILE, resumeLinkProps } from "../../data";
import { useSite } from "../SiteContext";
import {
  Eyebrow,
  GradientText,
  PrimaryAnchor,
  SecondaryAnchor,
  SecondaryButton,
  Section,
  reveal,
  spotlightStyles,
  useSpotlight,
} from "../ui";

const Contact = () => {
  const { copyEmail } = useSite();
  const onMove = useSpotlight();

  return (
    <Section id="contact" {...reveal}>
      <Panel onMouseMove={onMove}>
        <Eyebrow index="07">contact</Eyebrow>
        <h2>
          Let's build something <GradientText>reliable.</GradientText>
        </h2>
        <p className="lead">
          I'm open to software engineering roles, especially where product engineering and quality sit
          together. I'm based in {PROFILE.location} and open to opportunities across North America. Email
          is the fastest way to reach me.
        </p>

        <Actions>
          <PrimaryAnchor href={`mailto:${PROFILE.email}`}>
            <FiMail aria-hidden="true" /> {PROFILE.email}
          </PrimaryAnchor>
          <SecondaryButton type="button" onClick={copyEmail}>
            <FiCopy aria-hidden="true" /> Copy email
          </SecondaryButton>
          <SecondaryAnchor {...resumeLinkProps}>
            <FiDownload aria-hidden="true" /> Resume
          </SecondaryAnchor>
        </Actions>

        <Links>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
        </Links>
      </Panel>
    </Section>
  );
};

export default Contact;

const Panel = styled.div`
  ${spotlightStyles}
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-5);
  padding: clamp(2.5rem, 7vw, 5rem) clamp(1.25rem, 5vw, 4rem);
  border-radius: 28px;
  border: 1px solid var(--color-border-strong);
  background: radial-gradient(ellipse 70% 60% at 50% 0%, rgba(74, 222, 128, 0.12), transparent 70%),
    var(--color-surface);
  text-align: center;

  h2 {
    font-size: clamp(2.2rem, 6vw, 4rem);
    font-weight: 650;
    letter-spacing: -0.045em;
    line-height: 1.02;
    text-wrap: balance;
  }

  .lead {
    max-width: 38rem;
    color: var(--color-muted);
    font-size: var(--text-lg);
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);

  @media (max-width: 560px) {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
`;

const Links = styled.div`
  display: flex;
  gap: var(--space-5);

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: var(--text-sm);
    color: var(--color-muted);
    border-bottom: 1px solid transparent;
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  a:hover {
    color: var(--color-text);
    border-bottom-color: var(--color-border-strong);
  }
`;
