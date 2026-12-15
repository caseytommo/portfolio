export interface Project {
  title: string;
  summary: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Python Automation Script",
    summary:
      "CLI utility built in Python to automate repetitive tasks from the terminal. (Example entry — swap with a real project.)",
    tags: ["Python", "CLI", "Placeholder"],
  },
  {
    title: "Lua Script Tool",
    summary:
      "Lightweight script built with Lua for quick, focused automation jobs. (Example entry — swap with a real project.)",
    tags: ["Lua", "Scripting", "Placeholder"],
  },
];
