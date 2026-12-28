/**
 * Common / shared code barrel exports.
 *
 * Re-exports shared data modules, validation/utility libraries, hooks,
 * context providers, and device-agnostic UI helpers.
 */

// Data
export * from '../data/agency';
export * from '../data/countries';
export * from '../data/process';
export * from '../data/projects';
export * from '../data/services';
export * from '../data/stateDistrictPostalData';
export * from '../data/team';

// Lib / utilities / hooks
export * from '../lib/dynamicPricing';
export * from '../lib/locationValidation';
export * from '../lib/sound';
export * from '../lib/submitLead';
export * from '../lib/useIsMobile';
export * from '../lib/utils';
export * from '../lib/validations';
export * from '../lib/firebase/client';

// Context
export * from '../context/AuthContext';

// Shared layout & UI primitives
export * from '../components/layout/SmoothScrollProvider';
export * from '../components/ui/GrainOverlay';
export * from '../components/ui/LoadingScreen';
export * from '../components/scrollytelling/ScrollReveal';
export * from '../components/dashboard/ui';
