import { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { PROFILE, credentials, education, experience, heroSpecs, projects, skillGroups } from "../../data";
import { useSite } from "../SiteContext";
import { Eyebrow, Section, SectionHeader, SectionLead, SectionTitle, reveal } from "../ui";

const OPEN_TARGETS = {
  github: { url: PROFILE.github },
  linkedin: { url: PROFILE.linkedin },
  ...Object.fromEntries(projects.map((p) => [p.id, { path: p.deepDivePath }])),
  resume: { path: "/resume" },
};

const COMMANDS = [
  ["help", "list available commands"],
  ["whoami", "the short version"],
  ["about", "a little more detail"],
  ["experience", "where I've worked"],
  ["projects", "things I've built"],
  ["skills", "languages, frameworks, tools"],
  ["education", "school and coursework"],
  ["contact", "how to reach me"],
  ["open <target>", "github · linkedin · resume · " + projects.map((p) => p.id).join(" · ")],
  ["resume", "download the PDF"],
  ["copy email", "copy my email address"],
  ["npm test", "run the suite"],
  ["clear", "clear the screen"],
];

const COMPLETIONS = [
  "help",
  "whoami",
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
  "resume",
  "clear",
  "history",
  "ls",
  "date",
  "echo",
  "npm test",
  "copy email",
  "sudo hire-joshua",
  ...Object.keys(OPEN_TARGETS).map((t) => `open ${t}`),
  "cat about.md",
  "cat contact.txt",
];

const FILES = {
  "about.md": "about",
  "experience.log": "experience",
  "projects/": "projects",
  "skills.json": "skills",
  "education.txt": "education",
  "contact.txt": "contact",
  "resume.pdf": "resume",
};

const Accent = ({ children }) => <span className="accent">{children}</span>;
const Dim = ({ children }) => <span className="dim">{children}</span>;

const WELCOME = [
  <span key="w1">
    joshua-os v2026.11 · <Dim>type</Dim> <Accent>help</Accent> <Dim>to get started, or try</Dim>{" "}
    <Accent>sudo hire-joshua</Accent>
  </span>,
];

const Terminal = () => {
  const site = useSite();
  const [lines, setLines] = useState(() => WELCOME.map((node, i) => ({ id: `w${i}`, node })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const idRef = useRef(0);

  const print = useCallback((...nodes) => {
    setLines((prev) => [...prev, ...nodes.map((node) => ({ id: `l${(idRef.current += 1)}`, node }))]);
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  useEffect(() => {
    const focus = () => inputRef.current?.focus({ preventScroll: true });
    window.addEventListener("terminal:focus", focus);
    return () => window.removeEventListener("terminal:focus", focus);
  }, []);

  const run = (raw) => {
    const cmdline = raw.trim();
    print(
      <span>
        <span className="prompt">❯</span> {cmdline}
      </span>
    );
    if (!cmdline) return;

    setHistory((h) => [...h, cmdline]);
    setCursor(-1);
    execute(cmdline);
  };

  /** Prints the output for one command line (no prompt echo). */
  const execute = (cmdline) => {
    const [cmd, ...args] = cmdline.split(/\s+/);
    const arg = args.join(" ");
    const lower = cmd.toLowerCase();

    switch (lower) {
      case "help":
        print(
          ...COMMANDS.map(([name, desc]) => (
            <span className="row">
              <Accent>{name.padEnd(16, " ")}</Accent>
              <Dim>{desc}</Dim>
            </span>
          ))
        );
        break;
      case "whoami":
        print(
          <span>
            <strong>{PROFILE.name}</strong>, software engineer. {PROFILE.role} at {PROFILE.company}, based in{" "}
            {PROFILE.location}.
          </span>
        );
        break;
      case "about":
        print(
          <span>
            York U Software Engineering grad (Dec 2025). I build full-stack apps and the automation that keeps
            them honest: Playwright, Appium, Selenium, and AI agents that triage failing pipelines.
          </span>,
          <span>
            {credentials.map((c) => (
              <span key={c.label} className="row">
                <Accent>✓</Accent> {c.label} <Dim>· {c.detail}</Dim>
              </span>
            ))}
          </span>
        );
        break;
      case "experience":
      case "exp":
      case "work":
        print(
          ...experience.map((job) => (
            <span className="row">
              <span className="hash">{job.hash}</span> <strong>{job.company}</strong> <Dim>·</Dim> {job.title}{" "}
              <Dim>({job.dates})</Dim>
              {"\n  "}
              <Dim>└─</Dim> {job.summary}
            </span>
          )),
          <Dim>tip: scroll up to the experience section for the full diff.</Dim>
        );
        break;
      case "projects":
      case "ls-projects":
        print(
          ...projects.map((p) => (
            <span className="row">
              <Accent>{p.id.padEnd(12, " ")}</Accent>
              <strong>{p.name}</strong> <Dim>· {p.tagline}</Dim>
            </span>
          )),
          <span>
            <Dim>run</Dim> <Accent>open {projects[0].id}</Accent> <Dim>to read a case study.</Dim>
          </span>
        );
        break;
      case "skills":
        print(
          ...skillGroups.map((g) => (
            <span className="row">
              <Accent>{g.title.padEnd(20, " ")}</Accent>
              {g.items.join(", ")}
            </span>
          ))
        );
        break;
      case "education":
        print(
          <span>
            <strong>{education.school}</strong> · {education.degree} <Dim>({education.dates})</Dim>
          </span>,
          <Dim>coursework: {education.coursework.join(", ")}</Dim>
        );
        break;
      case "contact":
        print(
          <span className="row">
            <Accent>{"email".padEnd(10, " ")}</Accent>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </span>,
          <span className="row">
            <Accent>{"linkedin".padEnd(10, " ")}</Accent>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              linkedin.com/in/joshua-hanif
            </a>
          </span>,
          <span className="row">
            <Accent>{"github".padEnd(10, " ")}</Accent>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              github.com/{PROFILE.handle}
            </a>
          </span>
        );
        break;
      case "resume":
        site.downloadResume();
        print(<span>Downloading Joshua-Hanif-Resume.pdf…</span>);
        break;
      case "copy":
        if (arg.toLowerCase() === "email") {
          site.copyEmail();
          print(<span>Copied {PROFILE.email} to clipboard.</span>);
        } else {
          print(<Dim>usage: copy email</Dim>);
        }
        break;
      case "open": {
        const target = OPEN_TARGETS[arg.toLowerCase()];
        if (!target) {
          print(<Dim>usage: open {"<"}{Object.keys(OPEN_TARGETS).join(" | ")}{">"}</Dim>);
        } else if (target.url) {
          window.open(target.url, "_blank", "noopener,noreferrer");
          print(<span>Opening {arg} in a new tab…</span>);
        } else {
          print(<span>Navigating to {target.path}…</span>);
          window.setTimeout(() => site.navigate(target.path), 350);
        }
        break;
      }
      case "ls":
        print(
          <span className="row">
            {Object.keys(FILES).map((f) => (
              <span key={f} className={f.endsWith("/") ? "dir" : undefined}>
                {f}
                {"   "}
              </span>
            ))}
          </span>
        );
        break;
      case "cat": {
        const mapped = FILES[arg];
        if (mapped && mapped !== "resume" && mapped !== "projects") {
          execute(mapped);
        } else if (mapped === "resume") {
          print(<Dim>cat: resume.pdf is a binary file. Try `resume`.</Dim>);
        } else if (mapped === "projects") {
          print(<Dim>cat: projects/: Is a directory</Dim>);
        } else {
          print(<Dim>cat: {arg || "<file>"}: No such file. Try `ls`.</Dim>);
        }
        break;
      }
      case "npm":
      case "npx":
        if (/test/.test(arg)) {
          print(
            ...heroSpecs.map((s) => (
              <span className="row">
                <Accent>✓</Accent> <Dim>[{s.suite}]</Dim> {s.title}
              </span>
            )),
            <span>
              <Accent>{heroSpecs.length} passed</Accent> <Dim>· 0 flaky</Dim>
            </span>
          );
        } else {
          print(<Dim>{lower}: only `test` is wired up here.</Dim>);
        }
        break;
      case "sudo":
        if (/hire/.test(arg)) {
          print(
            <span>
              <Accent>[sudo]</Accent> verifying candidate…
            </span>,
            <span>
              <Accent>✓</Accent> tests passing · <Accent>✓</Accent> ISTQB certified · <Accent>✓</Accent> ships to
              prod
            </span>,
            <span>
              Access granted. Run <Accent>contact</Accent> or <Accent>copy email</Accent> to finish the job.
            </span>
          );
        } else {
          print(<Dim>visitor is not in the sudoers file. This incident will be reported.</Dim>);
        }
        break;
      case "rm":
        print(<Dim>Nice try. The regression suite would catch that.</Dim>);
        break;
      case "date":
        print(<span>{new Date().toString()}</span>);
        break;
      case "echo":
        print(<span>{arg}</span>);
        break;
      case "history":
        print(
          ...(history.length ? history : ["(empty)"]).map((h, i) => (
            <span>
              <Dim>{String(i + 1).padStart(3, " ")}</Dim> {h}
            </span>
          ))
        );
        break;
      case "clear":
      case "cls":
        setLines([]);
        break;
      case "exit":
      case "quit":
        print(<Dim>There's no escape. But `contact` gets you a human.</Dim>);
        break;
      case "vim":
      case "nano":
      case "emacs":
        print(<Dim>{lower}: editor wars are out of scope. Try `help`.</Dim>);
        break;
      default:
        print(
          <span>
            <Dim>command not found:</Dim> {cmd}. <Dim>Type</Dim> <Accent>help</Accent>
            <Dim>.</Dim>
          </span>
        );
    }
  };

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      run(input);
      setInput("");
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      const next = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cursor === -1) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(-1);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    } else if (event.key === "Tab") {
      const value = input.trim().toLowerCase();
      if (!value) return; // let Tab move focus normally
      const matches = COMPLETIONS.filter((c) => c.startsWith(value));
      if (matches.length === 1) {
        event.preventDefault();
        setInput(matches[0]);
      } else if (matches.length > 1) {
        event.preventDefault();
        print(<Dim>{matches.join("   ")}</Dim>);
      }
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  };

  const quick = (cmd) => {
    run(cmd);
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <Section id="terminal" {...reveal}>
      <SectionHeader>
        <Eyebrow index="06">terminal</Eyebrow>
        <SectionTitle>Prefer the command line?</SectionTitle>
        <SectionLead>
          It's a real (tiny) shell. Try <code>help</code>, <code>projects</code>, or <code>npm test</code>.
          Tab completes, ↑ recalls history.
        </SectionLead>
      </SectionHeader>

      <Window
        onClick={() => {
          // Don't steal focus while the visitor is selecting text to copy.
          if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
        }}
      >
        <Bar aria-hidden="true">
          <span className="dots">
            <i />
            <i />
            <i />
          </span>
          <span>visitor@joshua-os: ~</span>
          <span />
        </Bar>
        <Body ref={bodyRef} role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((line) => (
            <div key={line.id} className="line">
              {line.node}
            </div>
          ))}
          <InputRow>
            <label htmlFor="terminal-input" className="prompt">
              <span aria-hidden="true">❯</span>
              <span className="sr-only">Terminal command</span>
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="type a command…"
            />
          </InputRow>
        </Body>
      </Window>

      <Quick>
        {["help", "whoami", "projects", "npm test", "sudo hire-joshua", "clear"].map((c) => (
          <button key={c} type="button" onClick={() => quick(c)}>
            {c}
          </button>
        ))}
      </Quick>
    </Section>
  );
};

export default Terminal;

const Window = styled.div`
  border-radius: 14px;
  border: 1px solid var(--color-border-strong);
  background: rgba(8, 10, 12, 0.88);
  box-shadow: 0 30px 80px -30px rgba(0, 0, 0, 0.9), 0 0 60px -30px rgba(74, 222, 128, 0.25);
  overflow: hidden;
  cursor: text;
`;

const Bar = styled.div`
  display: grid;
  grid-template-columns: 4rem 1fr 4rem;
  align-items: center;
  padding: 0.55rem 0.9rem;
  border-bottom: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.025);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--color-faint);
  text-align: center;

  .dots {
    display: flex;
    gap: 6px;
  }

  i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #2a2e35;
  }
`;

const Body = styled.div`
  height: clamp(18rem, 48vh, 26rem);
  overflow-y: auto;
  padding: 1rem 1.1rem;
  font-family: var(--font-mono);
  font-size: 0.82rem;
  line-height: 1.7;
  color: var(--color-text);
  overscroll-behavior: contain;

  .line {
    white-space: pre-wrap;
    word-break: break-word;
  }

  .row {
    display: block;
  }

  .accent {
    color: var(--color-accent-text);
  }

  .dim {
    color: var(--color-faint);
  }

  .prompt {
    color: var(--color-accent);
  }

  .hash {
    color: var(--color-amber);
  }

  .dir {
    color: var(--color-cyan);
  }

  strong {
    font-weight: 600;
  }

  a {
    color: var(--color-cyan);
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const InputRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;

  input {
    flex: 1;
    min-width: 0;
    background: transparent;
    border: none;
    outline: none;
    color: var(--color-text);
    font-family: var(--font-mono);
    font-size: 0.82rem;
    caret-color: var(--color-accent);

    &::placeholder {
      color: #3c424b;
    }

    @media (pointer: coarse) {
      font-size: 16px; /* prevents iOS zoom on focus */
    }
  }
`;

const Quick = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);

  button {
    padding: 0.35rem 0.75rem;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: rgba(255, 255, 255, 0.025);
    color: var(--color-muted);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    cursor: pointer;
    transition: color 0.2s ease, border-color 0.2s ease;
  }

  button:hover {
    color: var(--color-accent-text);
    border-color: rgba(74, 222, 128, 0.4);
  }
`;
