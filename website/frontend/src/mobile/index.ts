/**
 * Mobile UI barrel exports.
 *
 * Re-exports every mobile-specific component from `src/components/<domain>/mobile/*`
 * so callers can import mobile views from a single top-level entry point.
 */

// Layout
export { MobileNavbar as Navbar } from '../components/layout/mobile/Navbar';
export { MobileFooter as Footer } from '../components/layout/mobile/Footer';

// Home
export { HeroSection } from '../components/home/mobile/HeroSection';
export { StatementSection } from '../components/home/mobile/StatementSection';
export { ServicesPreview } from '../components/home/mobile/ServicesPreview';
export { ProjectsSection } from '../components/home/mobile/ProjectsSection';
export { ProcessTimeline } from '../components/home/mobile/ProcessTimeline';
export { ShowcaseSlider } from '../components/home/mobile/ShowcaseSlider';
export { TestimonialsSection } from '../components/home/mobile/TestimonialsSection';
export { FaqSection } from '../components/home/mobile/FaqSection';
export { FinalCTA } from '../components/home/mobile/FinalCTA';
export { MobileWhyTrustUs as WhyTrustUs } from '../components/home/mobile/WhyTrustUs';
export { MobileProvenTrackRecord as ProvenTrackRecord } from '../components/home/mobile/ProvenTrackRecord';
export { MobileTechStackMarquee as TechStackMarquee } from '../components/home/mobile/TechStackMarquee';
export { default as ThreeHeroCanvas } from '../components/home/mobile/ThreeHeroCanvas';

// About
export { AboutHeroMobile as AboutHero } from '../components/about/mobile/AboutHero';
export { AboutStatementMobile as AboutStatement } from '../components/about/mobile/AboutStatement';
export { AboutApproachMobile as AboutApproach } from '../components/about/mobile/AboutApproach';
export { AboutGalleryMobile as AboutGallery } from '../components/about/mobile/AboutGallery';
export { AboutTeamMobile as AboutTeam } from '../components/about/mobile/AboutTeam';

// Contact
export { ContactHeroMobile as ContactHero } from '../components/contact/mobile/ContactHero';
export { ContactFormMobile as ContactForm } from '../components/contact/mobile/ContactForm';
export { ContactRowMobile as ContactRow } from '../components/contact/mobile/ContactRow';
export { ContactEmailLinkMobile as ContactEmailLink } from '../components/contact/mobile/ContactEmailLink';
export { ArrowCircleMobile as ArrowCircle } from '../components/contact/mobile/ArrowCircle';
export { DecorGraphicMobile as DecorGraphic } from '../components/contact/mobile/DecorGraphic';
export { SocialLinksMobile as SocialLinks } from '../components/contact/mobile/SocialLinks';
export { StudioMetaMobile as StudioMeta } from '../components/contact/mobile/StudioMeta';

// Process
export { ProcessHero } from '../components/process/mobile/ProcessHero';
export { ProcessMarquee } from '../components/process/mobile/ProcessMarquee';
export { ProcessSupport } from '../components/process/mobile/ProcessSupport';
export { StepExplorer } from '../components/process/mobile/StepExplorer';
export { WindingTimeline } from '../components/process/mobile/WindingTimeline';

// Services
export { SectionHeading } from '../components/services/mobile/SectionHeading';
export { ServiceFAQ } from '../components/services/mobile/ServiceFAQ';
export { ServicesPath } from '../components/services/mobile/ServicesPath';
export { TechStackShowcase } from '../components/services/mobile/TechStackShowcase';

// Dashboard
export { MobileActivityFeed as ActivityFeed } from '../components/dashboard/mobile/ActivityFeed';
export { MobileContractCenter as ContractCenter } from '../components/dashboard/mobile/ContractCenter';
export { MobileDashboardHeader as DashboardHeader } from '../components/dashboard/mobile/DashboardHeader';
export { MobileNewProjectModal as NewProjectModal } from '../components/dashboard/mobile/NewProjectModal';
export { MobileProjectCard as ProjectCard } from '../components/dashboard/mobile/ProjectCard';
export { MobileSignatureModal as SignatureModal } from '../components/dashboard/mobile/SignatureModal';
export { MobileStatStrip as StatStrip } from '../components/dashboard/mobile/StatStrip';
export { MobileSupportPanel as SupportPanel } from '../components/dashboard/mobile/SupportPanel';

// UI
export { MobileCustomSelect as CustomSelect } from '../components/ui/mobile/CustomSelect';
export { MobileLoadingScreen as LoadingScreen } from '../components/ui/mobile/LoadingScreen';
export { MobileMagneticCta as MagneticCta } from '../components/ui/mobile/MagneticCta';
export { MobileStrokeNavLink as StrokeNavLink } from '../components/ui/mobile/StrokeNavLink';
