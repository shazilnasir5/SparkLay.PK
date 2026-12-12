import React from 'react';
import {
  Droplets,
  Armchair,
  Sparkles,
  Layers,
  Disc,
  Cog,
  ShieldCheck,
} from 'lucide-react';
import { ServiceIconKey } from '../data/sparklayData';

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ icon, className = 'w-6 h-6' }) => {
  switch (icon) {
    case 'wash':
      return <Droplets className={className} strokeWidth={1.9} />;
    case 'interior':
      return <Armchair className={className} strokeWidth={1.9} />;
    case 'exterior':
      return <Sparkles className={className} strokeWidth={1.9} />;
    case 'paint':
      return <Layers className={className} strokeWidth={1.9} />;
    case 'polish':
      return <ShieldCheck className={className} strokeWidth={1.9} />;
    case 'engine':
      return <Cog className={className} strokeWidth={1.9} />;
    case 'wheels':
      return <Disc className={className} strokeWidth={1.9} />;
  }
};
