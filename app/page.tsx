import { getBriefs, getLatestBrief } from "@/lib/briefs";
import BriefView from "@/components/BriefView";
import BriefNav from "@/components/BriefNav";
import Sidebar from "@/components/Sidebar";

export default async function Home() {
  const [briefs, latest] = await Promise.all([getBriefs(), getLatestBrief()]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-[1fr_200px] gap-10">
      <div>
        {latest ? (
          <BriefView brief={latest} />
        ) : (
          <p className="text-sm text-gray-400">No briefs yet. Run /morning-brief to generate one.</p>
        )}
      </div>
      <Sidebar briefs={briefs} latest={latest} />
    </div>
  );
}
