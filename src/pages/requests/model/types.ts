export type Request = {
  id: string;
  authorId: string | null;
  service: string;
  description: string;
  status: string;
  assignee: string | null;
  outcome: Outcome;
  resolution: string | null;
  completedBy: string | null;
  completedAt: string | null;
  question: Qestion | null;
  answer: Answer | null;
  history: HistoryEntry[];
};

export type Qestion = {
  id: string;
  text: string;
  author: string;
  createdAt: string;
};

export type Answer = {
  questionId: string;
  text: string;
  author: string;
  createdAt: string;
};

export type HistoryEntry = {
  id: string;
  action: string;
  author: string;
  createdAt: string;
  previousStatus: string | null;
  currentStatus: string;
  text?: string;
  questionId?: string;
};

export type Employee = 'Anna' | 'Vasya' | 'Operator' | null;

export type Outcome = '' | 'Assistance Provided' | 'Unable to Help';
