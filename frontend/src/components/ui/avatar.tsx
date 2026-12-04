'use client';

import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

function Avatar({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'relative flex size-8 shrink-0 overflow-hidden rounded-full bg-[#E8EDFF] dark:bg-[#1B2435]',
        className
      )}
      {...props}
    />
  );
}

function AvatarImage({ className, alt, src }: { className?: string; alt: string; src: string }) {
  return <Image src={src} alt={alt} fill sizes="48px" className={cn('object-cover', className)} />;
}

function AvatarFallback({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'flex size-full items-center justify-center text-xs font-semibold text-[#315CFF] dark:text-[#91A5FF]',
        className
      )}
      {...props}
    />
  );
}

export { Avatar, AvatarImage, AvatarFallback };
