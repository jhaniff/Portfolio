import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { PROFILE, resumeLinkProps } from "../data";
import CommandPalette from "./CommandPalette";

const SiteContext = createContext(null);

export const useSite = () => {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside <SiteProvider>");
  return ctx;
};

const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  }
};

export const SiteProvider = ({ children }) => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const notify = useCallback((message) => {
    window.clearTimeout(toastTimer.current);
    setToast({ message, id: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  // ScrollManager (App.js) scrolls to the hash on every navigation.
  const goToSection = useCallback(
    (id) => navigate({ pathname: "/", hash: `#${id}` }, { replace: pathname === "/" }),
    [navigate, pathname]
  );

  const copyEmail = useCallback(async () => {
    const ok = await copyText(PROFILE.email);
    notify(ok ? `Copied ${PROFILE.email}` : "Couldn't copy. Email is " + PROFILE.email);
    return ok;
  }, [notify]);

  const downloadResume = useCallback(() => {
    const a = document.createElement("a");
    a.href = resumeLinkProps.href;
    a.download = resumeLinkProps.download;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    notify("Downloading resume…");
  }, [notify]);

  const openTerminal = useCallback(() => {
    goToSection("terminal");
    window.setTimeout(() => window.dispatchEvent(new Event("terminal:focus")), 450);
  }, [goToSection]);

  // Global ⌘K / Ctrl+K (and "/" when not typing) opens the palette.
  useEffect(() => {
    const onKeyDown = (event) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      } else if (event.key === "/" && !typing && !paletteOpen) {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [paletteOpen]);

  const value = useMemo(
    () => ({
      paletteOpen,
      openPalette: () => setPaletteOpen(true),
      closePalette: () => setPaletteOpen(false),
      notify,
      goToSection,
      copyEmail,
      downloadResume,
      openTerminal,
      navigate,
    }),
    [paletteOpen, notify, goToSection, copyEmail, downloadResume, openTerminal, navigate]
  );

  return (
    <SiteContext.Provider value={value}>
      {children}
      <CommandPalette />
      <ToastRegion role="status" aria-live="polite">
        <AnimatePresence>
          {toast && (
            <Toast
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <FiCheck aria-hidden="true" />
              {toast.message}
            </Toast>
          )}
        </AnimatePresence>
      </ToastRegion>
    </SiteContext.Provider>
  );
};

const ToastRegion = styled.div`
  position: fixed;
  left: 50%;
  bottom: 1.5rem;
  transform: translateX(-50%);
  z-index: 60;
  pointer-events: none;
`;

const Toast = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 0.65rem 1rem;
  border-radius: 999px;
  background: rgba(16, 19, 24, 0.92);
  border: 1px solid var(--color-border-strong);
  backdrop-filter: blur(12px);
  box-shadow: 0 20px 50px -12px rgba(0, 0, 0, 0.7);
  font-size: var(--text-sm);
  white-space: nowrap;

  svg {
    color: var(--color-accent);
  }
`;
