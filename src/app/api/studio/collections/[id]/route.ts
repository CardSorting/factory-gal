import { NextResponse } from "next/server";
import { ensureHydrated } from "@/lib/store";
import { requireApiUser } from "@/lib/api/auth";
import {
  getCollectionForRead,
  listSharesByCollection,
} from "@/lib/studio";
import {
  collectionToMap,
  holderLeaderboard,
  recipeSummary,
  customizationLabels,
} from "@/lib/studio/presenter";
import { listForCollection } from "@/lib/studio/mint-history";
import { userLikedCollection } from "@/lib/studio/likes";
import { curvePreview } from "@/lib/studio/bonding-curve";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  await ensureHydrated();
  const { id } = await params;
  const auth = await requireApiUser(req);
  const user = auth.ok ? auth.user : null;

  const collection = getCollectionForRead(id);
  if (!collection) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const shares = listSharesByCollection(id);
  const holders = holderLeaderboard(shares, collection.sharesCap);
  const mintHistory = listForCollection(id, 30);

  return NextResponse.json({
    collection: collectionToMap(collection),
    liked: user ? userLikedCollection(user.uid, id) : false,
    recipeSummary: recipeSummary(collection.recipe),
    customizationLabels: customizationLabels(collection.customization),
    holders,
    shares: shares.filter((s) => !s.soldBack).slice(-24),
    mintHistory,
    curvePreview: curvePreview(collection.sharesCap, 24),
  });
}
