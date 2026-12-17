import React from 'react';
import About from '../components/About';
import CallToAction from '../components/CallToAction';

const AboutPage: React.FC = () => (
  <>
    <About as="h1" />
    <CallToAction
      heading="Let's Build What's Next, Together."
      text="Discover how PikFusion's technology, healthcare and outsourcing services can support your organization's evolving needs."
      button="Talk to Our Team"
    />
  </>
);

export default AboutPage;
