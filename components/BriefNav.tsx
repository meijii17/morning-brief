import type { Brief } from "@/lib/briefs";

export default function BriefNav({
  briefs,
  currentDate,
}: {
  briefs: Brief[];
  currentDate?: string;
}) {
  return (
    <ul className="space-y-1">
      {briefs.map((b) => (
        <li key={b.date}>
          <a
            href={`/briefs/${b.date}`}
            className={`text-xs block py-0.5 ${
              b.date === currentDate
                ? "font-bold text-black"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {b.date}
          </a>
        </li>
      ))}
    </ul>
  );
}
