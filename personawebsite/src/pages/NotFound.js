import styled from "styled-components";
import { useLocation } from "react-router-dom";
import { PrimaryLink } from "../components/ui";

const NotFound = () => {
  const { pathname } = useLocation();
  return (
    <Wrap>
      <pre aria-hidden="true">
        <span className="fail">✗</span> 1 failed{"\n"}
        {"  "}[router] › resolves {pathname}
        {"\n\n"}
        {"  "}Error: expect(page).toHaveURL(…){"\n"}
        {"  "}Received: <span className="fail">404</span>
      </pre>
      <h1>This page didn't pass.</h1>
      <p>The link may be old, or the route was renamed. The good stuff is one click away.</p>
      <PrimaryLink to="/">Back to home</PrimaryLink>
    </Wrap>
  );
};

export default NotFound;

const Wrap = styled.div`
  width: min(40rem, 100%);
  margin: 0 auto;
  padding: clamp(4rem, 12vw, 8rem) 0;
  display: grid;
  justify-items: start;
  gap: var(--space-4);

  pre {
    width: 100%;
    padding: 1rem 1.2rem;
    border-radius: var(--radius-md);
    border: 1px solid rgba(251, 113, 133, 0.3);
    background: rgba(251, 113, 133, 0.05);
    font-size: 0.8rem;
    line-height: 1.7;
    color: var(--color-muted);
    overflow-x: auto;
  }

  .fail {
    color: var(--color-rose);
  }

  h1 {
    font-size: var(--text-3xl);
    letter-spacing: -0.03em;
  }

  p {
    color: var(--color-muted);
  }
`;
