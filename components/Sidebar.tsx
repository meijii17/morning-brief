import type { Brief } from "@/lib/briefs";
import BriefNav from "@/components/BriefNav";

export default function Sidebar({
  briefs,
  latest,
}: {
  briefs: Brief[];
  latest: Brief | null;
}) {
  return (
    <aside className="space-y-6 pt-16">
      <section>
        <h3 className="text-[10px] tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-1 mb-3">
          Recent briefs
        </h3>
        <BriefNav briefs={briefs} currentDate={latest?.date} />
      </section>

      {latest && (
        <section>
          <h3 className="text-[10px] tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-1 mb-3">
            Source registry
          </h3>
          <ul className="space-y-1">
            {Object.entries(latest.sources).map(([src, count]) => (
              <li key={src} className="flex justify-between text-xs">
                <span className="text-gray-600 truncate">{src}</span>
                <span className={`font-bold ml-2 tabular-nums ${count === 0 ? "text-gray-300" : "text-black"}`}>
                  {count}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h3 className="text-[10px] tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-1 mb-3">
          Delivery log
        </h3>
        {latest?.slack_ping?.sent ? (
          <div className="text-xs">
            <span className="text-green-600 font-bold">● </span>
            <a
              href={latest.slack_ping.link}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-gray-600 hover:text-black"
            >
              Slack ping sent
            </a>
          </div>
        ) : (
          <p className="text-xs text-gray-400">No ping sent.</p>
        )}
      </section>
    </aside>
  );
}
