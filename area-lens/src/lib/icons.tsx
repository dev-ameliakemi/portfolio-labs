import {
  Building2,
  BusFront,
  CarFront,
  Droplets,
  Footprints,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  ShoppingCart,
  Store,
  Trees,
  Users,
  Volume2,
  Wallet,
  Waves,
  Waypoints,
  Wifi,
  Zap,
  MapPin,
  type LucideIcon,
} from 'lucide-react';

/** Resolve a stored icon name (from data) to a Lucide component. */
const REGISTRY: Record<string, LucideIcon> = {
  Building2,
  BusFront,
  CarFront,
  Droplets,
  Footprints,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  ShoppingCart,
  Store,
  Trees,
  Users,
  Volume2,
  Wallet,
  Waves,
  Waypoints,
  Wifi,
  Zap,
  MapPin,
};

export function getIcon(name: string): LucideIcon {
  return REGISTRY[name] ?? MapPin;
}
