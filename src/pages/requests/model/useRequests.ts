import { useState } from 'react';
import type { HistoryEntry, Outcome, Question, Request, User } from './types';

export default function useRequests(activeUser: User | null) {
  const initialRequest: Request = {
    id: crypto.randomUUID(),
    author: 'Anna',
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

  const [requests, setRequests] = useState<Request[]>([initialRequest]);

  function claimRequest(id: string) {
    const historyId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          (activeUser === 'Anna' || activeUser === 'Vasya') &&
          request.author !== activeUser &&
          request.status === 'Queued'
        ) {
          return {
            ...request,
            status: 'In Progress',
            assignee: activeUser,
            history: [
              ...request.history,
              {
                id: historyId,
                action: 'Started',
                author: activeUser,
                createdAt,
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

  function completeRequest(id: string, outcome: Outcome, resolution: string) {
    const historyId = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeUser &&
          activeUser !== null
        ) {
          const history = {
            id: historyId,
            action: 'Completed',
            author: activeUser,
            createdAt,
            previousStatus: request.status,
            currentStatus: 'Completed',
          } satisfies HistoryEntry;

          return {
            ...request,
            assignee: null,
            status: 'Completed',
            outcome,
            resolution,
            completedBy: activeUser,
            completedAt: createdAt,
            history: [...request.history, history],
          };
        }
        return request;
      }),
    );
  }

  function askQuestion(id: string, text: string) {
    if (activeUser === null || activeUser === 'Operator') {
      return;
    }

    if (text.trim() === '') return;

    const createdAt = new Date().toISOString();
    const question: Question = {
      id: crypto.randomUUID(),
      text,
      author: activeUser,
      createdAt,
    };
    const historyId = crypto.randomUUID();

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'In Progress' &&
          request.assignee === activeUser
        ) {
          const history = {
            id: historyId,
            action: 'Question asked',
            author: activeUser,
            createdAt,
            previousStatus: request.status,
            currentStatus: 'Awaiting Clarification',
            text: question.text,
            questionId: question.id,
          } satisfies HistoryEntry;

          return {
            ...request,
            status: 'Awaiting Clarification',
            question,
            history: [...request.history, history],
          };
        }
        return request;
      }),
    );
  }

  function answerQuestion(id: string, text: string) {
    const createdAt = new Date().toISOString();
    const historyId = crypto.randomUUID();

    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (
          request.id === id &&
          request.status === 'Awaiting Clarification' &&
          activeUser !== null &&
          activeUser === request.author &&
          request.question &&
          text.trim() !== ''
        ) {
          const history = {
            id: historyId,
            action: 'Answered',
            author: activeUser,
            createdAt,
            previousStatus: request.status,
            currentStatus: 'In Progress',
            text,
            questionId: request.question.id,
          } satisfies HistoryEntry;

          return {
            ...request,
            status: 'In Progress',
            answer: {
              text,
              author: activeUser,
              createdAt,
              questionId: request.question.id,
            },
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

  return {
    requests,
    claimRequest,
    completeRequest,
    askQuestion,
    answerQuestion,
    addRequest,
  };
}
