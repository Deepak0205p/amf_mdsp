/**
 * Desktop UI barrel exports.
 *
 * Re-exports every desktop-specific component from `src/components/<domain>/desktop/*`
 * so callers can import desktop views from a single top-level entry point.
 */

// Layout
export { DesktopNavbar as Navbar } from './layout/Navbar';
export { DesktopFooter as Footer } from './layout/Footer';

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
export { DesktopWhyTrustUs as WhyTrustUs } from './home/WhyTrustUs';
export { DesktopProvenTrackRecord as ProvenTrackRecord } from './home/ProvenTrackRecord';
export { DesktopTechStackMarquee as TechStackMarquee } from './home/TechStackMarquee';
export { default as ThreeHeroCanvas } from './home/ThreeHeroCanvas';

// About
export { AboutHeroDesktop as AboutHero } from './about/AboutHero';
export { AboutStatementDesktop as AboutStatement } from './about/AboutStatement';
export { AboutApproachDesktop as AboutApproach } from './about/AboutApproach';
export { AboutGalleryDesktop as AboutGallery } from './about/AboutGallery';
export { AboutTeamDesktop as AboutTeam } from './about/AboutTeam';

// Contact
export { ContactHeroDesktop as ContactHero } from './contact/ContactHero';
export { ContactFormDesktop as ContactForm } from './contact/ContactForm';
export { ContactRowDesktop as ContactRow } from './contact/ContactRow';
export { ContactEmailLinkDesktop as ContactEmailLink } from './contact/ContactEmailLink';
export { ArrowCircleDesktop as ArrowCircle } from './contact/ArrowCircle';
export { DecorGraphicDesktop as DecorGraphic } from './contact/DecorGraphic';
export { SocialLinksDesktop as SocialLinks } from './contact/SocialLinks';
export { StudioMetaDesktop as StudioMeta } from './contact/StudioMeta';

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
export { TechStackShowcase, getTechMeta } from './services/TechStackShowcase';

// Dashboard
export { DesktopActivityFeed as ActivityFeed } from './dashboard/ActivityFeed';
export { DesktopContractCenter as ContractCenter } from './dashboard/ContractCenter';
export { DesktopDashboardHeader as DashboardHeader } from './dashboard/DashboardHeader';
export { DesktopNewProjectModal as NewProjectModal } from './dashboard/NewProjectModal';
export { DesktopProjectCard as ProjectCard } from './dashboard/ProjectCard';
export { DesktopSignatureModal as SignatureModal } from './dashboard/SignatureModal';
export { DesktopStatStrip as StatStrip } from './dashboard/StatStrip';
export { DesktopSupportPanel as SupportPanel } from './dashboard/SupportPanel';

// UI
export { DesktopCustomSelect as CustomSelect } from './ui/CustomSelect';
export { DesktopLoadingScreen as LoadingScreen } from './ui/LoadingScreen';
export { DesktopMagneticCta as MagneticCta } from './ui/MagneticCta';
export { DesktopStrokeNavLink as StrokeNavLink } from './ui/StrokeNavLink';
