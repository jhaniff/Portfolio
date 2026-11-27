import { useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowRight,
  FiBriefcase,
  FiCode,
  FiCopy,
  FiDownload,
  FiFileText,
  FiFolder,
  FiGithub,
  FiHome,
  FiLinkedin,
  FiMail,
  FiSearch,
  FiTerminal,
  FiUser,
  FiZap,
} from "react-icons/fi";
import { PROFILE, projects } from "../data";
import { useSite } from "./SiteContext";
import { Kbd } from "./ui";

const openExternal = (url) => window.open(url, "_blank", "noopener,noreferrer");

const buildCommands = (site) => [
  { group: "Navigate", label: "Home", icon: FiHome, run: () => site.navigate("/"), keywords: "top start" },
  { group: "Navigate", label: "About", icon: FiUser, run: () => site.goToSection("about"), keywords: "bio who" },
  { group: "Navigate", label: "Experience", icon: FiBriefcase, run: () => site.goToSection("experience"), keywords: "work jobs ibm blaise johnson" },
  { group: "Navigate", label: "AI test triage workflow", icon: FiZap, run: () => site.goToSection("workflow"), keywords: "agents mcp playwright" },
  { group: "Navigate", label: "Projects", icon: FiFolder, run: () => site.goToSection("projects"), keywords: "work portfolio" },
  { group: "Navigate", label: "Skills", icon: FiCode, run: () => site.goToSection("skills"), keywords: "stack tech tools" },
  { group: "Navigate", label: "Contact", icon: FiMail, run: () => site.goToSection("contact"), keywords: "hire reach" },
  ...projects.map((p) => ({
    group: "Case studies",
    label: `${p.name}: ${p.tagline}`,
    icon: FiFileText,
    run: () => site.navigate(p.deepDivePath),
    keywords: p.tech.join(" "),
  })),
  { group: "Actions", label: "Open the interactive terminal", icon: FiTerminal, run: site.openTerminal, keywords: "cli shell console" },
  { group: "Actions", label: "Copy email address", icon: FiCopy, run: site.copyEmail, keywords: "contact clipboard" },
  { group: "Actions", label: "Send an email", icon: FiMail, run: () => { window.location.href = `mailto:${PROFILE.email}`; }, keywords: "contact mailto" },
  { group: "Actions", label: "Download resume (PDF)", icon: FiDownload, run: site.downloadResume, keywords: "cv pdf" },
  { group: "Actions", label: "View web resume", icon: FiFileText, run: () => site.navigate("/resume"), keywords: "cv" },
  { group: "Links", label: "GitHub", icon: FiGithub, run: () => openExternal(PROFILE.github), keywords: "code repos" },
  { group: "Links", label: "LinkedIn", icon: FiLinkedin, run: () => openExternal(PROFILE.linkedin), keywords: "profile" },
];

/** Loose subsequence match so "exp" finds Experience and "ymt" finds yuMeet. */
const score = (query, text) => {
  if (!query) return 1;
  const q = query.toLowerCase();
  const t = text.toLowerCase();
  if (t.includes(q)) return 3 - t.indexOf(q) / t.length;
  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i += 1) {
    if (t[i] === q[qi]) qi += 1;
  }
  return qi === q.length ? 1 : 0;
};

const CommandPalette = () => {
  const site = useSite();
  const { paletteOpen, closePalette } = site;
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  const commands = useMemo(() => buildCommands(site), [site]);

  const results = useMemo(
    () =>
      commands
        .map((cmd) => ({ cmd, s: score(query, `${cmd.label} ${cmd.group} ${cmd.keywords || ""}`) }))
        .filter((r) => r.s > 0)
        .sort((a, b) => (query ? b.s - a.s : 0))
        .map((r) => r.cmd),
    [commands, query]
  );

  useEffect(() => {
    if (paletteOpen) {
      returnFocusRef.current = document.activeElement;
      setQuery("");
      setActive(0);
      document.body.style.overflow = "hidden";
      window.setTimeout(() => inputRef.current?.focus(), 10);
    } else {
      document.body.style.overflow = "";
      if (returnFocusRef.current instanceof HTMLElement) returnFocusRef.current.focus();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [paletteOpen]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const runCommand = (cmd) => {
    closePalette();
    // Let the dialog unmount (and focus restore) before navigating.
    window.setTimeout(() => cmd.run(), 60);
  };

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || (event.key === "Tab" && !event.shiftKey)) {
      event.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (event.key === "ArrowUp" || (event.key === "Tab" && event.shiftKey)) {
      event.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[active]) runCommand(results[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      closePalette();
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {paletteOpen && (
        <Overlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closePalette();
          }}
        >
          <Panel
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <SearchRow>
              <FiSearch aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search sections, projects, actions…"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[active] ? `palette-item-${active}` : undefined}
                aria-autocomplete="list"
                spellCheck={false}
                autoComplete="off"
              />
              <Kbd>esc</Kbd>
            </SearchRow>

            <List id="palette-list" role="listbox" ref={listRef} aria-label="Commands">
              {results.length === 0 && <Empty>No results for “{query}”. Try “resume” or “terminal”.</Empty>}
              {results.map((cmd, index) => {
                const showGroup = cmd.group !== lastGroup;
                lastGroup = cmd.group;
                const Icon = cmd.icon;
                return (
                  <li key={`${cmd.group}-${cmd.label}`} role="presentation">
                    {showGroup && !query && <GroupLabel aria-hidden="true">{cmd.group}</GroupLabel>}
                    <Item
                      id={`palette-item-${index}`}
                      data-index={index}
                      role="option"
                      aria-selected={index === active}
                      $active={index === active}
                      onMouseMove={() => setActive(index)}
                      onClick={() => runCommand(cmd)}
                    >
                      <Icon aria-hidden="true" />
                      <span className="label">{cmd.label}</span>
                      {index === active && <FiArrowRight className="go" aria-hidden="true" />}
                    </Item>
                  </li>
                );
              })}
            </List>

            <Footer>
              <span>
                <Kbd>↑</Kbd> <Kbd>↓</Kbd> navigate
              </span>
              <span>
                <Kbd>↵</Kbd> select
              </span>
              <span className="brand">~/joshua</span>
            </Footer>
          </Panel>
        </Overlay>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

const Overlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 12vh 1rem 1rem;
  background: rgba(3, 4, 6, 0.6);
  backdrop-filter: blur(6px);
`;

const Panel = styled(motion.div)`
  width: min(36rem, 100%);
  max-height: 70vh;
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  background: rgba(14, 16, 20, 0.96);
  border: 1px solid var(--color-border-strong);
  box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(74, 222, 128, 0.06);
  overflow: hidden;
`;

const SearchRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-4) var(--space-4);
  border-bottom: 1px solid var(--color-border);
  color: var(--color-muted);

  input {
    flex: 1;
    min-width: 0;
    background: transparent;
    border: none;
    outline: none;
    font-size: var(--text-md);
    color: var(--color-text);

    &::placeholder {
      color: var(--color-faint);
    }
  }
`;

const List = styled.ul`
  overflow-y: auto;
  padding: var(--space-2);
  overscroll-behavior: contain;
`;

const GroupLabel = styled.div`
  padding: var(--space-3) var(--space-3) var(--space-1);
  font-family: var(--font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-faint);
`;

const Item = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 0.6rem var(--space-3);
  border-radius: 10px;
  cursor: pointer;
  font-size: var(--text-sm);
  color: ${({ $active }) => ($active ? "var(--color-text)" : "var(--color-muted)")};
  background: ${({ $active }) => ($active ? "rgba(74, 222, 128, 0.1)" : "transparent")};

  svg {
    flex-shrink: 0;
    color: ${({ $active }) => ($active ? "var(--color-accent)" : "var(--color-faint)")};
  }

  .label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const Empty = styled.li`
  padding: var(--space-6) var(--space-4);
  text-align: center;
  color: var(--color-muted);
  font-size: var(--text-sm);
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-border);
  font-size: var(--text-xs);
  color: var(--color-faint);

  .brand {
    margin-left: auto;
    font-family: var(--font-mono);
  }

  @media (max-width: 480px) {
    span:not(.brand) {
      display: none;
    }
  }
`;
