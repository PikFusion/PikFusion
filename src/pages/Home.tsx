import React from 'react';
import HomeHero from '../components/HomeHero';
import ServicesShowcase from '../components/ServicesShowcase';
import { Intro, Strengths } from '../components/About';
import TechStack from '../components/TechStack';
import CallToAction from '../components/CallToAction';

const Home: React.FC = () => (
  <>
    <HomeHero />
    <Intro />
    <ServicesShowcase
      tone="mist"
      heading="Expertise That Drives Meaningful Transformation"
      text="Five service areas under one company. Start with the part of your operation that needs attention and add others as your needs grow."
    />
    <TechStack />
    <Strengths tone="white" />
    <CallToAction
      heading="Let's Build What's Next, Together."
      text="Discover how PikFusion's technology, healthcare and outsourcing services can support your organization's evolving needs."
      button="Talk to Our Team"
    />
  </>
);

export default Home;
