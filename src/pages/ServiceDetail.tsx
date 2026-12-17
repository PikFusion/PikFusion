import React from 'react';
import { useLocation } from 'react-router-dom';
import ServicePage from '../components/ServicePage';
import { getService } from '../data/services';
import { normalize } from '../data/seo';

/** Routed once per service in App.tsx, so the lookup always succeeds. */
const ServiceDetail: React.FC = () => {
  const service = getService(normalize(useLocation().pathname))!;
  return <ServicePage key={service.path} service={service} />;
};

export default ServiceDetail;
