
export interface Quiz {
  q: string;
  options: string[];
  answer: number;
}

export interface Project {
  id: string;
  title: string;
  short: string;
  icon: string;
  full: string;
  quiz: Quiz;
}

export interface Region {
  id: string;
  name: string;
  coords: [number, number];
  projects: Project[];
}

export interface HandData {
  x: number;
  y: number;
  isPinching: boolean;
  isPointing: boolean;
}
