import React from 'react';
import Portfolio from '../components/Portfolio';
import CallToAction from '../components/CallToAction';

const PortfolioPage: React.FC = () => (
  <>
    <Portfolio as="h1" showAllInitially />
    <CallToAction heading="Have a project in mind?" text="Tell us what you are planning. We will talk through scope, approach and the right starting point." button="Discuss Your Project" />
  </>
);

export default PortfolioPage;
