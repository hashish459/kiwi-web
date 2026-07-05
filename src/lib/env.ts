// Typed accessor for client-side env vars.
// Add new VITE_* vars to .env.example and surface them here.

const str = (value: string | undefined, fallback = ""): string =>
  (value ?? fallback).trim();

export const env = {
  siteUrl: str(process.env.VITE_SITE_URL, "https://kiwihospitality.com.np"),
  contactEmail: str(process.env.VITE_CONTACT_EMAIL, "kiwihospitality5@gmail.com"),
  contactPhone: str(process.env.VITE_CONTACT_PHONE, "+9779744620332"),
  contactAddress: str(process.env.VITE_CONTACT_ADDRESS, "New Baneshwor-10, Kathmandu, Nepal"),
  gtmId: str(process.env.VITE_GTM_ID),
  gaId: str(process.env.VITE_GA_ID),
  fbPixelId: str(process.env.VITE_FB_PIXEL_ID),
  apiBaseUrl: str(process.env.VITE_API_BASE_URL),
} as const;

export type Env = typeof env;
