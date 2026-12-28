/**
 * Desktop UI barrel exports.
 *
 * Re-exports every desktop-specific component from `src/components/<domain>/desktop/*`
 * so callers can import desktop views from a single top-level entry point.
 */

// Layout
export { DesktopNavbar as Navbar } from '../components/layout/desktop/Navbar';
export { DesktopFooter as Footer } from '../components/layout/desktop/Footer';

// Home
export { HeroSection } from '../components/home/desktop/HeroSection';
export { StatementSection } from '../components/home/desktop/StatementSection';
export { ServicesPreview } from '../components/home/desktop/ServicesPreview';
export { ProjectsSection } from '../components/home/desktop/ProjectsSection';
export { ProcessTimeline } from '../components/home/desktop/ProcessTimeline';
export { ShowcaseSlider } from '../components/home/desktop/ShowcaseSlider';
export { TestimonialsSection } from '../components/home/desktop/TestimonialsSection';
export { FaqSection } from '../components/home/desktop/FaqSection';
export { FinalCTA } from '../components/home/desktop/FinalCTA';
export { DesktopWhyTrustUs as WhyTrustUs } from '../components/home/desktop/WhyTrustUs';
export { DesktopProvenTrackRecord as ProvenTrackRecord } from '../components/home/desktop/ProvenTrackRecord';
export { DesktopTechStackMarquee as TechStackMarquee } from '../components/home/desktop/TechStackMarquee';
export { default as ThreeHeroCanvas } from '../components/home/desktop/ThreeHeroCanvas';

// About
export { AboutHeroDesktop as AboutHero } from '../components/about/desktop/AboutHero';
export { AboutStatementDesktop as AboutStatement } from '../components/about/desktop/AboutStatement';
export { AboutApproachDesktop as AboutApproach } from '../components/about/desktop/AboutApproach';
export { AboutGalleryDesktop as AboutGallery } from '../components/about/desktop/AboutGallery';
export { AboutTeamDesktop as AboutTeam } from '../components/about/desktop/AboutTeam';

// Contact
export { ContactHeroDesktop as ContactHero } from '../components/contact/desktop/ContactHero';
export { ContactFormDesktop as ContactForm } from '../components/contact/desktop/ContactForm';
export { ContactRowDesktop as ContactRow } from '../components/contact/desktop/ContactRow';
export { ContactEmailLinkDesktop as ContactEmailLink } from '../components/contact/desktop/ContactEmailLink';
export { ArrowCircleDesktop as ArrowCircle } from '../components/contact/desktop/ArrowCircle';
export { DecorGraphicDesktop as DecorGraphic } from '../components/contact/desktop/DecorGraphic';
export { SocialLinksDesktop as SocialLinks } from '../components/contact/desktop/SocialLinks';
export { StudioMetaDesktop as StudioMeta } from '../components/contact/desktop/StudioMeta';

// Process
export { ProcessHero } from '../components/process/desktop/ProcessHero';
export { ProcessMarquee } from '../components/process/desktop/ProcessMarquee';
export { ProcessSupport } from '../components/process/desktop/ProcessSupport';
export { StepExplorer } from '../components/process/desktop/StepExplorer';
export { WindingTimeline } from '../components/process/desktop/WindingTimeline';

// Services
export { SectionHeading } from '../components/services/desktop/SectionHeading';
export { ServiceFAQ } from '../components/services/desktop/ServiceFAQ';
export { ServicesPath } from '../components/services/desktop/ServicesPath';
export { TechStackShowcase, getTechMeta } from '../components/services/desktop/TechStackShowcase';

// Dashboard
export { DesktopActivityFeed as ActivityFeed } from '../components/dashboard/desktop/ActivityFeed';
export { DesktopContractCenter as ContractCenter } from '../components/dashboard/desktop/ContractCenter';
export { DesktopDashboardHeader as DashboardHeader } from '../components/dashboard/desktop/DashboardHeader';
export { DesktopNewProjectModal as NewProjectModal } from '../components/dashboard/desktop/NewProjectModal';
export { DesktopProjectCard as ProjectCard } from '../components/dashboard/desktop/ProjectCard';
export { DesktopSignatureModal as SignatureModal } from '../components/dashboard/desktop/SignatureModal';
export { DesktopStatStrip as StatStrip } from '../components/dashboard/desktop/StatStrip';
export { DesktopSupportPanel as SupportPanel } from '../components/dashboard/desktop/SupportPanel';

// UI
export { DesktopCustomSelect as CustomSelect } from '../components/ui/desktop/CustomSelect';
export { DesktopLoadingScreen as LoadingScreen } from '../components/ui/desktop/LoadingScreen';
export { DesktopMagneticCta as MagneticCta } from '../components/ui/desktop/MagneticCta';
export { DesktopStrokeNavLink as StrokeNavLink } from '../components/ui/desktop/StrokeNavLink';
