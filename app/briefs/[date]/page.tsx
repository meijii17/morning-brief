import { getBriefs } from "@/lib/briefs";
import BriefView from "@/components/BriefView";
import Sidebar from "@/components/Sidebar";
import { notFound } from "next/navigation";

export default async function BriefPage(props: PageProps<"/briefs/[date]">) {
  const { date } = await props.params;
  const briefs = await getBriefs();
  const brief = briefs.find((b) => b.date === date);
  if (!brief) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-[1fr_200px] gap-10">
      <div>
        <BriefView brief={brief} />
      </div>
      <Sidebar briefs={briefs} latest={brief} />
    </div>
  );
}

export async function generateStaticParams() {
  const briefs = await getBriefs();
  return briefs.map((b) => ({ date: b.date }));
}
