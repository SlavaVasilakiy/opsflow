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
};

export type Qestion = {
  id: string;
  text: string;
  author: string;
  createdAt: string;
};

export type Employee = 'Anna' | 'Vasya' | 'Operator' | null;

export type Outcome = '' | 'Assistance Provided' | 'Unable to Help';
