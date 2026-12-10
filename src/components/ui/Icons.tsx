import type { SVGProps } from 'react';
import { cn } from '@/lib/cn';

type IconProps = SVGProps<SVGSVGElement>;

export function DirectionalArrow({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cn('rtl-flip inline-block size-4 shrink-0', className)}
      {...props}
    >
      <path d="M3 10h13" />
      <path d="M11.5 5.5 16 10l-4.5 4.5" />
    </svg>
  );
}

export function DiagonalIndexMark({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cn('rtl-flip inline-block size-3.5 shrink-0', className)}
      {...props}
    >
      <path d="M5 15 15 5" />
      <path d="M7.5 5H15v7.5" />
    </svg>
  );
}

export function MenuLinesIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="square"
      aria-hidden="true"
      className={cn('inline-block size-5 shrink-0', className)}
      {...props}
    >
      <path d="M3 7h16" />
      <path d="M3 12h16" />
      <path d="M3 17h10" />
    </svg>
  );
}

export function CloseCrossIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden="true"
      className={cn('inline-block size-5 shrink-0', className)}
      {...props}
    >
      <path d="M4.5 4.5 15.5 15.5" />
      <path d="M15.5 4.5 4.5 15.5" />
    </svg>
  );
}

export function CopyFrameIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="square"
      aria-hidden="true"
      className={cn('inline-block size-4 shrink-0', className)}
      {...props}
    >
      <rect x="7" y="7" width="9" height="9" />
      <path d="M4 13V4h9" />
    </svg>
  );
}

export function CheckTickIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="square"
      aria-hidden="true"
      className={cn('inline-block size-4 shrink-0', className)}
      {...props}
    >
      <path d="M4 10.5 8 14.5 16 6" />
    </svg>
  );
}

export function RegistrationCorner({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      aria-hidden="true"
      className={cn('pointer-events-none size-4', className)}
      {...props}
    >
      <path d="M8 0v16M0 8h16" />
      <circle cx="8" cy="8" r="3" />
    </svg>
  );
}
