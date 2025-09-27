import { FileText, PlayCircle, Music } from 'lucide-react';
import type { ResourceType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ResourceIconProps {
  type: ResourceType;
  isCardIcon?: boolean;
}

export default function ResourceIcon({ type, isCardIcon = false }: ResourceIconProps) {
  const commonClasses = "h-8 w-8 text-primary bg-primary/10 rounded-full p-1.5";
  const cardIconClasses = "h-10 w-10 text-primary-foreground bg-primary/80 backdrop-blur-sm rounded-full p-2 shadow-lg";

  switch (type) {
    case 'Text':
      return <FileText className={cn(isCardIcon ? cardIconClasses : commonClasses)} />;
    case 'Video':
      return <PlayCircle className={cn(isCardIcon ? cardIconClasses : commonClasses)} />;
    case 'Audio':
      return <Music className={cn(isCardIcon ? cardIconClasses : commonClasses)} />;
    default:
      return null;
  }
}
