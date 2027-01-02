export type User = 'Anna' | 'Vasya' | 'Operator';

export type Request = {
  id: string;
  author: User | null;
  service: string;
  description: string;
  status: string;
  assignee: User | null;
  outcome: Outcome;
  resolution: string | null;
  completedBy: User | null;
  completedAt: string | null;
  question: Question | null;
  answer: Answer | null;
  history: HistoryEntry[];
};

export type Question = {
  id: string;
  text: string;
  author: User;
  createdAt: string;
};

export type Answer = {
  questionId: string;
  text: string;
  author: User;
  createdAt: string;
};

export type HistoryEntry = {
  id: string;
  action: string;
  author: User;
  createdAt: string;
  previousStatus: string | null;
  currentStatus: string;
  text?: string;
  questionId?: string;
};

export type Outcome = '' | 'Assistance Provided' | 'Unable to Help';
