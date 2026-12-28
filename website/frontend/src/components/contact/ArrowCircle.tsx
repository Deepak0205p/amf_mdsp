import { ArrowCircleDesktop } from '@/desktop/contact/ArrowCircle';
import { ArrowCircleMobile } from '@/mobile/contact/ArrowCircle';

export function ArrowCircle({ className = '' }: { className?: string }) {
  return (
    <>
      <span className="hidden md:inline-flex">
        <ArrowCircleDesktop className={className} />
      </span>
      <span className="inline-flex md:hidden">
        <ArrowCircleMobile className={className} />
      </span>
    </>
  );
}
