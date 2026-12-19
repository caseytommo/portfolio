export interface Tech {
  name: string;
  level: string;
  learning: boolean;
}

export const techs: Tech[] = [
  { name: 'Python', level: 'Using', learning: false },
  { name: 'C#', level: 'Currently Learning', learning: true },
  { name: 'Lua', level: 'Secondary Language', learning: false },
];

export interface Milestone {
  date: string;
  title: string;
  detail: string;
}

export const milestones: Milestone[] = [
  {
    date: '2020',
    title: 'Started developing on Roblox',
    detail: 'Began developing on Roblox, using Lua to code my own systems and games.',
  },
  {
    date: '2020 to 2023',
    title: 'Learning Roblox development',
    detail:
      'Spent three years learning Roblox development with Lua, building things like car driving and lighting systems.',
  },
  {
    date: '2023 to 2026',
    title: 'Learning Python',
    detail: 'Moved on to Python and spent this period building up my skills with it.',
  },
  {
    date: '2026 to present',
    title: 'Learning C#',
    detail: 'Currently learning C# as my second main language, one small project at a time.',
  },
];
