import { useState } from 'react';
import type { Employee, Outcome, Qestion, Request } from './types';

export default function useRequests(activeEmployee: Employee) {
  const annaTestRequest: Request = {
    id: crypto.randomUUID(),
    authorId: 'Anna',
    service: 'Test service name',
    description: 'Test service description',
    status: 'Queued',
    assignee: null,
    outcome: '',
    resolution: null,
    completedBy: null,
    completedAt: null,
    question: null,
  };

  const [requests, setRequests] = useState<Request[]>([annaTestRequest]);

  function handleStartWork(id: string, employee: Employee) {
    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          (activeEmployee === 'Anna' || activeEmployee === 'Vasya') &&
          request.authorId !== activeEmployee &&
          request.status === 'Queued'
        ) {
          return { ...request, status: 'In Progress', assignee: employee };
        }
        return request;
      }),
    );
  }

  function handleCompleteRequest(id: string, outcome: Outcome, resolution: string) {
    const date = new Date().toISOString();
    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeEmployee
        ) {
          return {
            ...request,
            assignee: null,
            status: 'Completed',
            outcome: outcome,
            resolution: resolution,
            completedBy: activeEmployee,
            completedAt: date,
          };
        }
        return request;
      }),
    );
  }

  function handleAskQuestion(id: string, text: string) {
    if (activeEmployee === null || activeEmployee === 'Operator') {
      return;
    }

    if (text.trim() === '') return;

    const currentQuestion: Qestion = {
      id: crypto.randomUUID(),
      text: text,
      author: activeEmployee,
      createdAt: new Date().toISOString(),
    };

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeEmployee
        ) {
          return {
            ...request,
            status: 'Awaiting Clarification',
            question: currentQuestion,
          };
        }
        return request;
      }),
    );
  }

  function addRequest(request: Request) {
    setRequests((previousRequests) => [...previousRequests, request]);
  }

  return {
    requests,
    handleStartWork,
    handleCompleteRequest,
    handleAskQuestion,
    addRequest,
  };
}
