import React from 'react';
import { Globe2, MapPin } from 'lucide-react';
import { primaryServices } from '../data/site';
import { serviceIcons } from './ui/serviceIcons';
import PanelVisual from './ui/PanelVisual';

/** About page header graphic: the five service areas. */
const AboutVisual: React.FC = () => (
  <PanelVisual
    title="Our service areas"
    rows={primaryServices.map((s) => ({ icon: serviceIcons[s.path], label: s.name }))}
    badges={[
      { icon: MapPin, label: 'Based in Bengaluru', accent: true },
      { icon: Globe2, label: 'Clients in 10+ countries' },
    ]}
  />
);

export default AboutVisual;
