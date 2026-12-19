export interface Project {
  title: string;
  summary: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Roblox Stage Lighting & Driving Systems",
    summary:
      "Custom-built Roblox systems written in Lua: a nightclub-style stage lighting setup and a basic car driving system, both built from scratch.",
    tags: ["Lua", "Roblox", "Game Systems"],
  },
];
