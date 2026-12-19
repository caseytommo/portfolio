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
    date: 'Started',
    title: 'First lines of Python',
    detail: 'Began learning programming fundamentals, including variables, loops and functions.',
  },
  {
    date: 'Now',
    title: 'GCSE Computer Science',
    detail: 'Studying Computer Science at school and building small projects as I go.',
  },
  {
    date: 'Next',
    title: 'Learning C#',
    detail: 'Working through C# as my second main language, one small project at a time.',
  },
];
