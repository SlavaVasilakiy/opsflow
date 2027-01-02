import { useState } from 'react';
import type { Employee, HistoryEntry, Outcome, Qestion, Request } from './types';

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
    answer: null,
    history: [
      {
        id: crypto.randomUUID(),
        action: 'Created',
        author: 'Anna',
        createdAt: new Date().toISOString(),
        previousStatus: null,
        currentStatus: 'Queued',
      },
    ],
  };

  const [requests, setRequests] = useState<Request[]>([annaTestRequest]);

  function handleStartWork(id: string, employee: Employee) {
    const historyId = crypto.randomUUID();
    const historyDate = new Date().toISOString();

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          (activeEmployee === 'Anna' || activeEmployee === 'Vasya') &&
          request.authorId !== activeEmployee &&
          request.status === 'Queued'
        ) {
          return {
            ...request,
            status: 'In Progress',
            assignee: employee,
            history: [
              ...request.history,
              {
                id: historyId,
                action: 'Started',
                author: activeEmployee,
                createdAt: historyDate,
                previousStatus: request.status,
                currentStatus: 'In Progress',
              },
            ],
          };
        }
        return request;
      }),
    );
  }

  function handleCompleteRequest(id: string, outcome: Outcome, resolution: string) {
    const historyId = crypto.randomUUID();
    const date = new Date().toISOString();
    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeEmployee &&
          activeEmployee !== null
        ) {
          const history = {
            id: historyId,
            action: 'Completed',
            author: activeEmployee,
            createdAt: date,
            previousStatus: request.status,
            currentStatus: 'Completed',
          } satisfies HistoryEntry;

          return {
            ...request,
            assignee: null,
            status: 'Completed',
            outcome: outcome,
            resolution: resolution,
            completedBy: activeEmployee,
            completedAt: date,
            history: [...request.history, history],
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

    const date = new Date().toISOString();
    const questionId = crypto.randomUUID();
    const historyId = crypto.randomUUID();
    const currentQuestion: Qestion = {
      id: questionId,
      text: text,
      author: activeEmployee,
      createdAt: date,
    };

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeEmployee
        ) {
          const history = {
            id: historyId,
            action: 'Question asked',
            author: activeEmployee,
            createdAt: date,
            previousStatus: request.status,
            currentStatus: 'Awaiting Clarification',
            text: currentQuestion.text,
            questionId: currentQuestion.id,
          } satisfies HistoryEntry;

          return {
            ...request,
            status: 'Awaiting Clarification',
            question: currentQuestion,
            history: [...request.history, history],
          };
        }
        return request;
      }),
    );
  }

  function addRequest(request: Request) {
    setRequests((previousRequests) => [...previousRequests, request]);
  }

  function handleAnswerQuestion(id: string, text: string) {
    const date = new Date().toISOString();
    const historyId = crypto.randomUUID();
    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'Awaiting Clarification' &&
          activeEmployee !== null &&
          activeEmployee === request.authorId &&
          request.question &&
          text.trim() !== ''
        ) {
          const history = {
            id: historyId,
            action: 'Answered',
            author: activeEmployee,
            createdAt: date,
            previousStatus: request.status,
            currentStatus: 'In Progress',
            text: text,
            questionId: request.question.id,
          } satisfies HistoryEntry;
          return {
            ...request,
            status: 'In Progress',
            answer: {
              text: text,
              author: activeEmployee,
              createdAt: date,
              questionId: request.question.id,
            },
            history: [...request.history, history],
          };
        }
        return request;
      }),
    );
  }

  return {
    requests,
    handleStartWork,
    handleCompleteRequest,
    handleAskQuestion,
    addRequest,
    handleAnswerQuestion,
  };
}
