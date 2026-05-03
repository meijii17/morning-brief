import fs from "fs";
import path from "path";

export type Brief = {
  date: string;
  generated_at: string;
  attention: string[];
  ticket_watch: string[];
  music_inbox: string[];
  world: Record<string, string[]>;
  slack_ping: { sent: boolean; link: string } | null;
  sources: Record<string, number>;
};

const DATA_DIR = path.join(process.cwd(), "data", "briefs");

export async function getBriefs(): Promise<Brief[]> {
  if (!fs.existsSync(DATA_DIR)) return [];
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .reverse();
  return files.map((f) => {
    const raw = fs.readFileSync(path.join(DATA_DIR, f), "utf-8");
    return JSON.parse(raw) as Brief;
  });
}

export async function getLatestBrief(): Promise<Brief | null> {
  const briefs = await getBriefs();
  return briefs[0] ?? null;
}
