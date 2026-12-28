import { ArrowCircleDesktop } from './desktop/ArrowCircle';
import { ArrowCircleMobile } from './mobile/ArrowCircle';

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
