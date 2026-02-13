import React from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail, 
  MapPin, 
  ExternalLink, 
  Code2, 
  Palette, 
  Terminal, 
  Send,
  MessageSquare,
  X,
  Sparkles,
  Download,
  ChevronRight
} from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, className, size = 20 }) => {
  const icons: Record<string, React.FC<any>> = {
    Github,
    Linkedin,
    Twitter,
    Mail,
    MapPin,
    ExternalLink,
    Code2,
    Palette,
    Terminal,
    Send,
    MessageSquare,
    X,
    Sparkles,
    Download,
    ChevronRight
  };

  const LucideIcon = icons[name];

  if (!LucideIcon) return null;

  return <LucideIcon className={className} size={size} />;
};

export default Icon;