/**
 * Mobile UI barrel exports.
 *
 * Re-exports every mobile-specific component from `src/components/<domain>/mobile/*`
 * so callers can import mobile views from a single top-level entry point.
 */

// Layout
export { MobileNavbar as Navbar } from './layout/Navbar';
export { MobileFooter as Footer } from './layout/Footer';

// Home
export { HeroSection } from './home/HeroSection';
export { StatementSection } from './home/StatementSection';
export { ServicesPreview } from './home/ServicesPreview';
export { ProjectsSection } from './home/ProjectsSection';
export { ProcessTimeline } from './home/ProcessTimeline';
export { ShowcaseSlider } from './home/ShowcaseSlider';
export { TestimonialsSection } from './home/TestimonialsSection';
export { FaqSection } from './home/FaqSection';
export { FinalCTA } from './home/FinalCTA';
export { MobileWhyTrustUs as WhyTrustUs } from './home/WhyTrustUs';
export { MobileProvenTrackRecord as ProvenTrackRecord } from './home/ProvenTrackRecord';
export { MobileTechStackMarquee as TechStackMarquee } from './home/TechStackMarquee';
export { default as ThreeHeroCanvas } from './home/ThreeHeroCanvas';

// About
export { AboutHeroMobile as AboutHero } from './about/AboutHero';
export { AboutStatementMobile as AboutStatement } from './about/AboutStatement';
export { AboutApproachMobile as AboutApproach } from './about/AboutApproach';
export { AboutGalleryMobile as AboutGallery } from './about/AboutGallery';
export { AboutTeamMobile as AboutTeam } from './about/AboutTeam';

// Contact
export { ContactHeroMobile as ContactHero } from './contact/ContactHero';
export { ContactFormMobile as ContactForm } from './contact/ContactForm';
export { ContactRowMobile as ContactRow } from './contact/ContactRow';
export { ContactEmailLinkMobile as ContactEmailLink } from './contact/ContactEmailLink';
export { ArrowCircleMobile as ArrowCircle } from './contact/ArrowCircle';
export { DecorGraphicMobile as DecorGraphic } from './contact/DecorGraphic';
export { SocialLinksMobile as SocialLinks } from './contact/SocialLinks';
export { StudioMetaMobile as StudioMeta } from './contact/StudioMeta';

// Process
export { ProcessHero } from './process/ProcessHero';
export { ProcessMarquee } from './process/ProcessMarquee';
export { ProcessSupport } from './process/ProcessSupport';
export { StepExplorer } from './process/StepExplorer';
export { WindingTimeline } from './process/WindingTimeline';

// Services
export { SectionHeading } from './services/SectionHeading';
export { ServiceFAQ } from './services/ServiceFAQ';
export { ServicesPath } from './services/ServicesPath';
export { TechStackShowcase } from './services/TechStackShowcase';

// Dashboard
export { MobileActivityFeed as ActivityFeed } from './dashboard/ActivityFeed';
export { MobileContractCenter as ContractCenter } from './dashboard/ContractCenter';
export { MobileDashboardHeader as DashboardHeader } from './dashboard/DashboardHeader';
export { MobileNewProjectModal as NewProjectModal } from './dashboard/NewProjectModal';
export { MobileProjectCard as ProjectCard } from './dashboard/ProjectCard';
export { MobileSignatureModal as SignatureModal } from './dashboard/SignatureModal';
export { MobileStatStrip as StatStrip } from './dashboard/StatStrip';
export { MobileSupportPanel as SupportPanel } from './dashboard/SupportPanel';

// UI
export { MobileCustomSelect as CustomSelect } from './ui/CustomSelect';
export { MobileLoadingScreen as LoadingScreen } from './ui/LoadingScreen';
export { MobileMagneticCta as MagneticCta } from './ui/MagneticCta';
export { MobileStrokeNavLink as StrokeNavLink } from './ui/StrokeNavLink';
