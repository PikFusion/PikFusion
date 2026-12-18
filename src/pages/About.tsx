import React from 'react';
import About, { Strengths } from '../components/About';
import CallToAction from '../components/CallToAction';
import PageHeader from '../components/PageHeader';

const AboutPage: React.FC = () => (
  <>
    <PageHeader
      path="/about"
      title="Your Digital Growth Partner — PikFusion"
      lead="A technology company helping businesses build fast, secure and scalable digital products."
    />
    <About />
    <Strengths />
    <CallToAction
      heading="Let's Build What's Next, Together."
      text="Discover how PikFusion's technology, healthcare and outsourcing services can support your organization's evolving needs."
      button="Talk to Our Team"
    />
  </>
);

export default AboutPage;
