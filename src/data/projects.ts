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
    title: "Roblox Car Driving System",
    summary:
      "A basic car driving system built from scratch for Roblox, handling vehicle movement and controls.",
    tags: ["Lua", "Roblox", "Game Systems"],
  },
  {
    title: "Roblox Car Lighting System",
    summary:
      "A custom lighting system for vehicles in Roblox, built with Lua to add working car lights.",
    tags: ["Lua", "Roblox", "Lighting"],
  },
  {
    title: "Furniture Models for Zweird (Strict Dad Roblox Game)",
    summary:
      "Created furniture models for 'Zweird', a strict dad inspired Roblox game, handling the 3D asset side of the project.",
    tags: ["Roblox", "3D Modelling", "Game Assets"],
  },
];
