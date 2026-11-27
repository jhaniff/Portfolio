import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FiCommand, FiDownload, FiMenu, FiSearch, FiX } from "react-icons/fi";
import { navSections, resumeLinkProps } from "../data";
import { useSite } from "./SiteContext";
import { Kbd } from "./ui";

export const isMac = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mac, setMac] = useState(false);
  const { pathname, hash } = useLocation();
  const { openPalette } = useSite();
  const onHome = pathname === "/";
  const toggleRef = useRef(null);
  const mobileNavRef = useRef(null);
  const wasOpenRef = useRef(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => setMac(isMac()), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (wasOpenRef.current && !isOpen) {
      toggleRef.current?.focus();
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const nav = mobileNavRef.current ?? document.getElementById("mobile-nav");
    const toggle = toggleRef.current;
    const focusables = () => (nav ? Array.from(nav.querySelectorAll("a[href], button")) : []);
    focusables()[0]?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const items = toggle ? [toggle, ...focusables()] : focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!onHome) {
      setActiveHash("");
      return undefined;
    }

    const ids = navSections.map((section) => section.hash);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveHash(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    );

    // Sections mount with the page; wait a tick so they exist.
    const timer = window.setTimeout(() => {
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }, 0);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [onHome]);

  const isActive = (sectionHash) => {
    if (sectionHash === "projects" && pathname.startsWith("/portfolio")) return true;
    return onHome && activeHash === sectionHash;
  };

  return (
    <Header className="site-nav" $scrolled={scrolled}>
      <Progress style={{ scaleX: progress }} aria-hidden="true" />
      <Brand to="/" aria-label="Joshua Hanif, home">
        <span className="prompt" aria-hidden="true">
          ❯
        </span>
        <span>joshua</span>
        <span className="dim">.hanif</span>
        <span className="cursor" aria-hidden="true" />
      </Brand>

      <DesktopNav aria-label="Primary">
        {navSections.map((link) => (
          <NavLink
            key={link.hash}
            to={{ pathname: "/", hash: `#${link.hash}` }}
            $active={isActive(link.hash)}
            aria-current={isActive(link.hash) ? "true" : undefined}
          >
            {isActive(link.hash) && (
              <ActivePill layoutId="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
            )}
            <span className="label">{link.label}</span>
          </NavLink>
        ))}
      </DesktopNav>

      <Right>
        <PaletteButton type="button" onClick={openPalette} aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K">
          <FiSearch aria-hidden="true" />
          <span className="text">Search</span>
          <span className="keys" aria-hidden="true">
            <Kbd>{mac ? <FiCommand /> : "Ctrl"}</Kbd>
            <Kbd>K</Kbd>
          </span>
        </PaletteButton>
        <ResumeButton {...resumeLinkProps}>
          <FiDownload aria-hidden="true" /> <span>Resume</span>
        </ResumeButton>
        <MenuToggle
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </MenuToggle>
      </Right>

      <AnimatePresence>
        {isOpen && (
          <MobileNav
            ref={mobileNavRef}
            id="mobile-nav"
            aria-label="Primary"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            {navSections.map((link, i) => (
              <MobileLink
                key={link.hash}
                to={{ pathname: "/", hash: `#${link.hash}` }}
                $active={isActive(link.hash)}
                aria-current={isActive(link.hash) ? "true" : undefined}
              >
                <span className="num">0{i + 1}</span>
                {link.label}
              </MobileLink>
            ))}
            <MobileLink as="a" {...resumeLinkProps}>
              <span className="num">↓</span>
              Resume (PDF)
            </MobileLink>
          </MobileNav>
        )}
      </AnimatePresence>
    </Header>
  );
};

export default Navbar;

const Header = styled.header`
  position: sticky;
  top: 0.75rem;
  z-index: 20;
  margin: 0 auto;
  width: min(var(--content-width), 100%);
  padding: 0.55rem 0.55rem 0.55rem 1.1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  border-radius: 999px;
  border: 1px solid ${({ $scrolled }) => ($scrolled ? "var(--color-border-strong)" : "var(--color-border)")};
  background: ${({ $scrolled }) => ($scrolled ? "rgba(10, 12, 15, 0.78)" : "rgba(10, 12, 15, 0.45)")};
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  box-shadow: ${({ $scrolled }) => ($scrolled ? "0 16px 40px -20px rgba(0,0,0,0.8)" : "none")};
  transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
`;

const Progress = styled(motion.div)`
  position: absolute;
  left: 1.5rem;
  right: 1.5rem;
  bottom: -1px;
  height: 1px;
  transform-origin: 0% 50%;
  background: var(--accent-gradient);
  opacity: 0.8;
`;

const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.1ch;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text);

  .prompt {
    color: var(--color-accent);
    margin-right: 0.8ch;
  }

  .dim {
    color: var(--color-faint);
    transition: color 0.2s ease;
  }

  .cursor {
    width: 0.55em;
    height: 1.05em;
    margin-left: 0.3ch;
    background: var(--color-accent);
    animation: blink 1.1s steps(1) infinite;
  }

  &:hover .dim {
    color: var(--color-muted);
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.15rem;

  @media (max-width: 900px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  position: relative;
  display: inline-flex;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  font-size: var(--text-sm);
  font-weight: 500;
  color: ${({ $active }) => ($active ? "var(--color-text)" : "var(--color-muted)")};
  transition: color 0.2s ease;

  .label {
    position: relative;
    z-index: 1;
  }

  &:hover {
    color: var(--color-text);
  }
`;

const ActivePill = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid var(--color-border);
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
`;

const PaletteButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.4rem 0.45rem 0.4rem 0.8rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.03);
  color: var(--color-muted);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

  .keys {
    display: inline-flex;
    gap: 3px;
  }

  .keys svg {
    width: 0.7rem;
    height: 0.7rem;
  }

  &:hover {
    color: var(--color-text);
    border-color: var(--color-border-strong);
    background: rgba(255, 255, 255, 0.06);
  }

  @media (max-width: 1060px) {
    .text {
      display: none;
    }
  }

  @media (max-width: 900px) {
    padding: 0.55rem;
    .keys {
      display: none;
    }
  }
`;

const ResumeButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.95rem;
  border-radius: 999px;
  background: var(--color-text);
  color: #0a0b0d;
  font-size: var(--text-sm);
  font-weight: 600;
  transition: transform 0.2s var(--ease-out), background 0.2s ease;

  &:hover {
    background: #fff;
    transform: translateY(-1px);
  }

  @media (max-width: 520px) {
    display: none;
  }
`;

const MenuToggle = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border);
  cursor: pointer;

  svg {
    width: 18px;
    height: 18px;
  }

  @media (max-width: 900px) {
    display: inline-flex;
  }
`;

const MobileNav = styled(motion.nav)`
  position: absolute;
  top: calc(100% + var(--space-2));
  left: 0;
  right: 0;
  padding: var(--space-3);
  border-radius: var(--radius-lg);
  background: rgba(12, 14, 18, 0.97);
  border: 1px solid var(--color-border-strong);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.85);
  display: flex;
  flex-direction: column;

  @media (min-width: 901px) {
    display: none;
  }
`;

const MobileLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: 0.85rem var(--space-3);
  border-radius: var(--radius-sm);
  font-size: var(--text-lg);
  font-weight: 500;
  color: ${({ $active }) => ($active ? "var(--color-text)" : "var(--color-muted)")};
  background: ${({ $active }) => ($active ? "rgba(255,255,255,0.05)" : "transparent")};

  .num {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--color-accent);
    width: 1.5rem;
  }

  &:hover {
    color: var(--color-text);
    background: rgba(255, 255, 255, 0.05);
  }
`;
