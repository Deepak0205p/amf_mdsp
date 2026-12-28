import { ContactEmailLinkDesktop } from '@/desktop/contact/ContactEmailLink';
import { ContactEmailLinkMobile } from '@/mobile/contact/ContactEmailLink';

interface ContactEmailLinkProps {
  href: string;
  children: string;
  className?: string;
  delay?: number;
}

export function ContactEmailLink(props: ContactEmailLinkProps) {
  return (
    <>
      <span className="hidden md:inline-block">
        <ContactEmailLinkDesktop {...props} />
      </span>
      <span className="inline-block md:hidden">
        <ContactEmailLinkMobile {...props} />
      </span>
    </>
  );
}
