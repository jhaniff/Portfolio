import styled from "styled-components";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { PROFILE } from "../data";
import { useSite } from "./SiteContext";
import { Kbd } from "./ui";

const Footer = () => {
  const { openPalette } = useSite();
  const year = new Date().getFullYear();

  return (
    <FooterShell className="site-footer">
      <Status>
        <span className="dot" aria-hidden="true" />
        <span>
          build <strong>passing</strong>
        </span>
        <span className="sep" aria-hidden="true">·</span>
        <span>
          {PROFILE.location}
        </span>
      </Status>

      <Middle>
        <span>
          Press{" "}
          <PaletteHint type="button" onClick={openPalette}>
            <Kbd>/</Kbd>
          </PaletteHint>{" "}
          anywhere to jump around.
        </span>
      </Middle>

      <Social>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <FiGithub />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FiLinkedin />
        </a>
        <a href={`mailto:${PROFILE.email}`} aria-label="Email">
          <FiMail />
        </a>
      </Social>

      <Legal>
        © {year} Joshua Hanif. Designed and built with React, styled-components, and Framer Motion.
      </Legal>
    </FooterShell>
  );
};

export default Footer;

const FooterShell = styled.footer`
  position: relative;
  margin: var(--space-8) auto var(--space-5);
  width: min(var(--content-width), 100%);
  padding-top: var(--space-6);
  border-top: 1px solid var(--color-border);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-muted);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }
`;

const Status = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);

  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--color-accent);
    animation: pulse-ring 2s ease-out infinite;
  }

  strong {
    color: var(--color-accent-text);
    font-weight: 500;
  }

  .sep {
    color: var(--color-faint);
  }
`;

const Middle = styled.div`
  font-size: var(--text-xs);
  color: var(--color-faint);
`;

const PaletteHint = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  vertical-align: middle;
`;

const Social = styled.div`
  justify-self: end;
  display: flex;
  gap: var(--space-2);

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    border-radius: 50%;
    border: 1px solid var(--color-border);
    color: var(--color-muted);
    transition: color 0.2s ease, border-color 0.2s ease, transform 0.2s var(--ease-out);
  }

  a:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
    transform: translateY(-2px);
  }

  @media (max-width: 760px) {
    justify-self: center;
  }
`;

const Legal = styled.small`
  grid-column: 1 / -1;
  font-size: var(--text-xs);
  color: var(--color-faint);
`;
