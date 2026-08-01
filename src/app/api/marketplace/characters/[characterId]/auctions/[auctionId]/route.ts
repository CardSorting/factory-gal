import { NextResponse } from "next/server";
import { requireApiUser } from "@/lib/api/auth";
import { getListing, cancelAuction } from "@/lib/marketplace";
import { ensureHydrated, flushStores } from "@/lib/store";

/**
 * GET    /api/marketplace/characters/:characterId/auctions/:auctionId  — listing detail (public)
 * DELETE /api/marketplace/characters/:characterId/auctions/:auctionId  — cancel (seller, no bids)
 * Port of MarketplaceController.show_listing/2 + cancel_auction/2.
 */
export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ characterId: string; auctionId: string }> },
) {
  const { characterId, auctionId } = await params;
  await ensureHydrated();
  const auth = await requireApiUser(req);
  const user = auth.ok ? auth.user : null;
  const result = getListing(characterId, auctionId, user?.uid ?? null);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 404 });
  return NextResponse.json(result.value);
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ characterId: string; auctionId: string }> },
) {
  const auth = await requireApiUser(req);
  if (!auth.ok) return auth.response;
  const { characterId, auctionId } = await params;
  await ensureHydrated();
  const result = cancelAuction(auth.user.uid, characterId, auctionId);
  await flushStores();
  if (!result.ok) {
    const status = result.error === "forbidden" ? 403 : result.error === "not_found" ? 404 : 409;
    return NextResponse.json({ error: result.error }, { status });
  }
  return NextResponse.json(result.value);
}
