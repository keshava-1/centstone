import {
  BriefcaseBusiness,
  Building2,
  Compass,
  Factory,
  FlaskConical,
  HeartPulse,
  Landmark,
  Monitor,
  Plane,
} from 'lucide-react';

const ICON_MAP = {
  HeartPulse,
  MonitorCode: Monitor,
  Monitor,
  FlaskConical,
  Compass,
  Landmark,
  BriefcaseBusiness,
  Plane,
  Factory,
  Building2,
};

export default function IndustryIcon({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Building2;
  return <Icon className={className} aria-hidden="true" />;
}
