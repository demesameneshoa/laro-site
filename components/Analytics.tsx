import Script from 'next/script';

// Google Analytics 4 via the Google tag (property "Laro Advertising", stream "LARO Advertising website",
// Measurement ID G-4KFV2ECHZ1). The tag ID below is the one Google gives for this stream.
// Loads only on the live production site, so local development and Vercel preview deployments are not counted.
// Page views on client-side navigation are picked up by GA4 Enhanced measurement (browser history events).
const TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID || 'GTM-ML7658W9';

export default function Analytics() {
  if (process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview') return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`} strategy="afterInteractive" />
      <Script id="google-tag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
      </Script>
    </>
  );
}
