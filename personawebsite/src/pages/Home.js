import styled from "styled-components";
import Hero, { Marquee, Stats } from "../components/home/Hero";
import About from "../components/home/About";
import Experience from "../components/home/Experience";
import Workflow from "../components/home/Workflow";
import Projects from "../components/home/Projects";
import Skills from "../components/home/Skills";
import Terminal from "../components/home/Terminal";
import Contact from "../components/home/Contact";

const Home = () => (
  <Stack>
    <HeroBlock>
      <Hero />
      <Stats />
    </HeroBlock>
    <Marquee />
    <About />
    <Experience />
    <Workflow />
    <Projects />
    <Skills />
    <Terminal />
    <Contact />
  </Stack>
);

export default Home;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--section-gap);
  padding-bottom: var(--space-6);
`;

const HeroBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: clamp(3rem, 8vw, 5rem);
`;
