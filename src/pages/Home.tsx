import React from 'react';
import HomeHero from '../components/HomeHero';
import ServicesShowcase from '../components/ServicesShowcase';
import Portfolio from '../components/Portfolio';
import About from '../components/About';
import CallToAction from '../components/CallToAction';
import Contact from '../components/Contact';

const Home: React.FC = () => (
  <>
    <HomeHero />
    <ServicesShowcase
      heading="Expertise That Drives Meaningful Transformation"
      text="Five service areas, one company. Start with the part of your operation that needs attention and bring in the others as you need them."
    />
    <Portfolio />
    <About />
    <CallToAction
      heading="Let's Build What's Next, Together."
      text="Discover how PikFusion's technology, healthcare and outsourcing services can support your organization's evolving needs."
      button="Talk to Our Team"
      to="#contact"
    />
    <Contact />
  </>
);

export default Home;
