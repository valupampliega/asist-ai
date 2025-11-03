import Image from 'next/image';
import { cn } from '@/lib/utils';

export function AppLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/LogoAsistAI.jpg"
      alt="AsistAI Logo"
      width={32}
      height={32}
      className={cn(className)}
    />
  );
}
