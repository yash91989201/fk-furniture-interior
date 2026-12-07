// Enable this production build option after the GA4 stream, consent settings
// and privacy copy are approved.
export const analyticsEnabled = import.meta.env.VITE_GTM_ENABLED === "true";
