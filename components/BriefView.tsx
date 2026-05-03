import type { Brief } from "@/lib/briefs";
import { renderLine } from "@/lib/renderLine";

export default function BriefView({ brief }: { brief: Brief }) {
  const fmt = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  });
  const dateLabel = fmt.format(new Date(brief.date + "T12:00:00"));

  return (
    <article className="space-y-8">
      <div className="border-b border-black pb-4">
        <p className="text-[10px] tracking-widest uppercase text-gray-400 mb-1">{dateLabel}</p>
        <h1 className="text-2xl font-bold tracking-tight">Morning Brief</h1>
      </div>

      {/* Attention */}
      <section>
        <h2 className="text-[10px] tracking-widest uppercase text-gray-400 mb-3 border-b border-gray-100 pb-1">
          What needs your attention
        </h2>
        {brief.attention.length > 0 ? (
          <ul className="space-y-2">
            {brief.attention.map((item, i) => (
              <li key={i} className="text-sm leading-snug flex gap-2">
                <span className="text-gray-300 select-none mt-0.5">—</span>
                <span dangerouslySetInnerHTML={{ __html: renderLine(item) }} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-400 italic">Inbox is clean.</p>
        )}
      </section>

      {/* Music & Ticket Inbox */}
      {brief.music_inbox.length > 0 && (
        <section>
          <h2 className="text-[10px] tracking-widest uppercase text-gray-400 mb-3 border-b border-gray-100 pb-1">
            Music &amp; ticket inbox
          </h2>
          <ul className="space-y-2">
            {brief.music_inbox.map((item, i) => (
              <li key={i} className="text-sm leading-snug flex gap-2">
                <span className="text-gray-300 select-none mt-0.5">—</span>
                <span dangerouslySetInnerHTML={{ __html: renderLine(item) }} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Ticket Watch */}
      {brief.ticket_watch.length > 0 && (
        <section>
          <h2 className="text-[10px] tracking-widest uppercase text-gray-400 mb-3 border-b border-gray-100 pb-1">
            Ticket watch
          </h2>
          <ul className="space-y-2">
            {brief.ticket_watch.map((item, i) => (
              <li key={i} className="text-sm leading-snug flex gap-2">
                <span className="text-gray-300 select-none mt-0.5">—</span>
                <span dangerouslySetInnerHTML={{ __html: renderLine(item) }} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* World */}
      <section>
        <h2 className="text-[10px] tracking-widest uppercase text-gray-400 mb-4 border-b border-gray-100 pb-1">
          What&apos;s in the world
        </h2>
        <div className="space-y-6">
          {Object.entries(brief.world).map(([pub, items]) => (
            <div key={pub}>
              <h3 className="text-xs font-bold uppercase tracking-wide mb-2">{pub}</h3>
              {items.length === 0 || (items.length === 1 && items[0].startsWith("_")) ? (
                <p className="text-xs text-gray-400 italic">
                  {items[0]?.replace(/^_|_$/g, "") ?? "Nothing matched today."}
                </p>
              ) : (
                <ul className="space-y-2">
                  {items.map((item, i) => (
                    <li key={i} className="text-sm leading-snug flex gap-2">
                      <span className="text-gray-300 select-none mt-0.5">—</span>
                      <span dangerouslySetInnerHTML={{ __html: renderLine(item) }} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
