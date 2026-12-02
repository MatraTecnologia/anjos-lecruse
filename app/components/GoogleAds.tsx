import Script from "next/script";

/**
 * Google Ads (gtag.js). O ID vem de NEXT_PUBLIC_GOOGLE_ADS_ID (ex.: "AW-1234567890"),
 * embutido no build. Sem ID, nada é injetado.
 */
export default function GoogleAds() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  if (!id) return null;

  // Conversão "visita" (Visualização de página). Rótulo do snippet do Google Ads:
  // send_to: 'AW-XXXX/<rótulo>' → NEXT_PUBLIC_GOOGLE_ADS_VISIT_LABEL="<rótulo>".
  const visitLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_VISIT_LABEL;
  const visitEvent = visitLabel
    ? `\ngtag('event', 'conversion', { send_to: '${id}/${visitLabel}' });`
    : "";

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');${visitEvent}`}
      </Script>
    </>
  );
}
