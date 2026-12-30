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
};

export type Employee = 'Anna' | 'Vasya' | 'Operator' | null;

export type Outcome = '' | 'Assistance Provided' | 'Unable to Help';
