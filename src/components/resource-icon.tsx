import { FileText, PlayCircle, Music } from 'lucide-react';
import type { ResourceType } from '@/lib/types';

interface ResourceIconProps {
  type: ResourceType;
}

export default function ResourceIcon({ type }: ResourceIconProps) {
  const commonClasses = "h-8 w-8 text-white bg-black/50 rounded-full p-1.5 backdrop-blur-sm";
  switch (type) {
    case 'Text':
      return <FileText className={commonClasses} />;
    case 'Video':
      return <PlayCircle className={commonClasses} />;
    case 'Audio':
      return <Music className={commonClasses} />;
    default:
      return null;
  }
}
