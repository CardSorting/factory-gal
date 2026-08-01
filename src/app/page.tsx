import { BRAND } from "@/lib/branding";

export const dynamic = "force-dynamic";

export default function HeadlessApiIndex() {
  const info = {
    name: `${BRAND.name} Headless API`,
    status: "online",
    description: "Headless avatar generation, gacha packs, batch streaming, and marketplace API.",
    usage: "Pass optional 'x-client-id' or 'x-api-key' header to isolate caller context.",
    endpoints: {
      avatarGeneration: "/api/avatar",
      batchJobs: "/api/batches",
      batchPreview: "/api/batches/preview",
      realtimeEvents: "/api/events/stream",
      forgePulls: "/api/forge/pull",
      gachaRotation: "/api/gacha/rotation",
      recentPulls: "/api/gacha/recent-pulls",
      marketplaceBrowse: "/api/marketplace/browse",
      marketplaceAuctions: "/api/marketplace/auctions",
      studioCollections: "/api/studio/collections",
      health: "/api/health",
    },
  };

  return (
    <html lang="en">
      <body style={{ margin: 0, padding: "2rem", backgroundColor: "#0b0c10", color: "#66fcf1", fontFamily: "monospace" }}>
        <h1>{info.name}</h1>
        <p>{info.description}</p>
        <pre style={{ backgroundColor: "#1f2833", padding: "1.5rem", borderRadius: "8px", color: "#c5c6c7" }}>
          {JSON.stringify(info, null, 2)}
        </pre>
      </body>
    </html>
  );
}
