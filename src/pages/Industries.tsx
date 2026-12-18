import React from 'react';
import PageHeader from '../components/PageHeader';
import Reach from '../components/Reach';
import CallToAction from '../components/CallToAction';

const IndustriesPage: React.FC = () => (
  <>
    <PageHeader
      path="/industries"
      title="Industries and global reach"
      lead="Where PikFusion's work is live today, and the industries we design, build and support websites and platforms for."
    />
    <Reach />
    <CallToAction
      heading="Working in one of these industries?"
      text="Tell us what you need and we will suggest where to begin."
      button="Talk to Our Team"
    />
  </>
);

export default IndustriesPage;
