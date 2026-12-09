import dynamic from "next/dynamic";
import TopPillLink from "@/components/TopPillLink";
import PageWrapper from "@/components/PageWrapper";
import { GuidesContentSkeleton } from "@/components/ui/LazySkeletons";
import { fetchPatchNotes } from "@/app/patch-notes/patch-notes-lib";
import { GUIDE_LANES, guideEditionStatus, latestOfficialGuidePatch } from "./guide-role-selection.js";
import { getApprovedGuide } from "./[slug]/GuideRevision";
import { championBalancePatches } from "./guide-catalog-changes.js";
import {
  hydrateGuideIndexItems,
  fetchChampionIndexFromApi,
  fetchGuideSummariesFromApi,
  fetchTierlistBulk,
} from "./guides-lib";

const GuidesIndexClient = dynamic(() => import("./GuidesIndexClient"), {
  loading: () => <GuidesContentSkeleton />,
});

export default async function GuidesPage() {
  const [guideItems, championIndex, tierlistBulk, patchNotes] = await Promise.all([
    fetchGuideSummariesFromApi(),
    fetchChampionIndexFromApi(),
    fetchTierlistBulk(),
    fetchPatchNotes({ next: { revalidate: 300 }, signal: AbortSignal.timeout(5000) }).catch(() => []),
  ]);

  const latestPatch = latestOfficialGuidePatch(patchNotes);
  const balancePatches = championBalancePatches(patchNotes);
  const items = hydrateGuideIndexItems(guideItems, championIndex, tierlistBulk).map((item) => {
    const lastBalancePatch = balancePatches.get(item.slug) ?? null;
    if (!item.hasGuide) return { ...item, lastBalancePatch };
    const hasCurrentEdition = latestPatch && GUIDE_LANES.some((lane) =>
      guideEditionStatus(getApprovedGuide(item.slug, lane)?.page.reviewedPatch, latestPatch) === "current",
    );
    // A reviewed role edition can still contain only recommendations, not measured full builds.
    const buildStatus = !latestPatch ? "См. гайд" : hasCurrentEdition ? "По роли" : "Не подтверждены";
    return { ...item, buildStatus, lastBalancePatch };
  });

  return (
    <PageWrapper
      title="Гайды по чемпионам"
      topContent={<TopPillLink href="/guides/creators">Мнения стримеров и каналы →</TopPillLink>}
      paragraphs={[
        "Патч записи не подтверждает сборку. Актуальные рекомендации, если они есть, открываются в гайде по позиции.",
      ]}
    >
      <GuidesIndexClient items={items} latestPatch={latestPatch} />
    </PageWrapper>
  );
}
