
export type ViewState = 'landing' | 'dashboard';

export interface StudentStats {
  elo: number;
  rank: number;
  winRate: number;
  puzzlesSolved: number;
  nextClass: {
    time: string;
    topic: string;
    coach: string;
  };
}

export interface HomeworkTask {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  dueDate: string;
  status: 'Pending' | 'Completed';
}

export interface Tournament {
  id: string;
  name: string;
  status: 'Live' | 'Upcoming';
  players: number;
  startTime: string;
}

export interface ProgressMetric {
  month: string;
  tactics: number;
  openings: number;
  endgame: number;
  timeManagement: number;
}
