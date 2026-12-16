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
    title: "Python Terminal Game",
    summary:
      "A small text-based game built in Python to practise loops, functions and game logic. (Placeholder — swap with a real project.)",
    tags: ["Python", "Beginner"],
  },
  {
    title: "Personal Website",
    summary:
      "This portfolio itself — built with HTML and CSS styling concepts, constantly evolving as I learn. (Placeholder — swap with a real project.)",
    tags: ["HTML", "CSS", "Web"],
  },
  {
    title: "C# Practice App",
    summary:
      "Small console exercises I'm building while learning C# as my second main language. (Placeholder — coming soon.)",
    tags: ["C#", "Learning"],
  },
];
