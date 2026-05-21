import React from 'react';
import * as LucideIcons from 'lucide-react';

interface DynamicIconProps {
  name: string;
  className?: string;
  size?: number | string;
}

export default function DynamicIcon({ name, className = '', size = 20 }: DynamicIconProps) {
  // Safe lookup of icons inside LucideIcons
  const IconComponent = (LucideIcons as any)[name];

  if (!IconComponent) {
    // Return a default fallback icon if the specified name doesn't exist
    return <LucideIcons.HelpCircle className={className} size={size} />;
  }

  return <IconComponent className={className} size={size} />;
}
