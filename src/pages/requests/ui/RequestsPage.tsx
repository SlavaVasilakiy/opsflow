import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Request, Employee, Outcome, Qestion } from '../types';
import RequestDetails from './RequestDetails';
import OutcomeForm from './OutcomeForm';
import ClarificationForm from './ClarificationForm';

export default function RequestsPage() {
  const [requestForm, setRequestForm] = useState({
    serviceName: '',
    requestDescription: '',
  });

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
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [activeEmployee, setActiveEmployee] = useState<Employee>(null);
  const [showServiceError, setShowServiceError] = useState(false);
  const [showDescriptionError, setShowDescriptionError] = useState(false);
  const [searchText, setSearchText] = useState('');

  function handleServiceNameChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    setRequestForm((previous) => ({ ...previous, serviceName: value }));
  }

  function handleRequestDescriptionChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;

    setRequestForm((previous) => ({ ...previous, requestDescription: value }));
  }

  function handleSearchTextChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    setSearchText(value);
  }

  function handleRequestFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const serviceIsEmpty = requestForm.serviceName.trim() === '';
    const descriptionIsEmpty = requestForm.requestDescription.trim() === '';
    setShowServiceError(serviceIsEmpty);
    setShowDescriptionError(descriptionIsEmpty);

    if (serviceIsEmpty || descriptionIsEmpty) {
      return;
    }

    const newRequest: Request = {
      id: crypto.randomUUID(),
      authorId: activeEmployee,
      service: requestForm.serviceName,
      description: requestForm.requestDescription,
      status: 'Queued',
      assignee: null,
      outcome: '',
      resolution: null,
      completedBy: null,
      completedAt: null,
      question: null,
    };

    setRequests((previousRequests) => [...previousRequests, newRequest]);

    setRequestForm({ serviceName: '', requestDescription: '' });
  }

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

  const operatorRequests = requests.filter((request) => request.authorId === 'Operator');

  const matchingRequests = operatorRequests.filter((request) =>
    request.service.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );

  const itQueuedRequests = requests.filter((request) => request.status === 'Queued');

  function handleEmployeeChange(employee: Employee) {
    setActiveEmployee(employee);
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

  return (
    <main>
      <div>
        <button onClick={() => handleEmployeeChange('Operator')}>Operator</button>
        <button onClick={() => handleEmployeeChange('Anna')}>Emploee: Anna</button>
        <button onClick={() => handleEmployeeChange('Vasya')}>Emploee: Vasya</button>
      </div>
      {activeEmployee === 'Operator' && (
        <>
          <h1>Requests</h1>
          <h2>New request</h2>
          <form onSubmit={handleRequestFormSubmit}>
            <label>
              Service{' '}
              <input
                value={requestForm.serviceName}
                onChange={handleServiceNameChange}
                aria-describedby={showServiceError ? 'serviceName' : undefined}
              />
            </label>
            {showServiceError && <span id='serviceName'>Service required</span>}
            <label>
              Description{' '}
              <textarea
                value={requestForm.requestDescription}
                onChange={handleRequestDescriptionChange}
                aria-describedby={showDescriptionError ? 'requestDescription' : undefined}
              />
            </label>
            {showDescriptionError && <span id='requestDescription'>Description is required</span>}
            <button type='submit'>Send</button>
          </form>

          <label>
            Search services <input value={searchText} onChange={handleSearchTextChange} />
          </label>

          <h2>Your requests</h2>
          {operatorRequests.length === 0 && <p>Requests list empty</p>}

          {matchingRequests.length === 0 && operatorRequests.length > 0 && (
            <p>No matching requests found</p>
          )}

          {requests.length !== 0 && matchingRequests.length !== 0 && (
            <ul>
              {matchingRequests.map(
                (request) =>
                  request.authorId === 'Operator' && (
                    <li key={request.id}>
                      <strong>Service: {request.service}</strong>
                      <button onClick={() => setSelectedRequestId(request.id)}>View details</button>
                      {selectedRequestId === request.id && <RequestDetails {...request} />}
                    </li>
                  ),
              )}
            </ul>
          )}
        </>
      )}

      {activeEmployee !== 'Operator' && activeEmployee && (
        <>
          <section>
            <h2>IT queue</h2>

            {itQueuedRequests.length === 0 && <p>Queue is empty</p>}

            {itQueuedRequests.length > 0 && (
              <ul>
                {itQueuedRequests.map((request) => (
                  <li key={request.id}>
                    <strong>Service: {request.service}</strong>
                    <RequestDetails {...request} />
                    {request.authorId !== activeEmployee && (
                      <button onClick={() => handleStartWork(request.id, activeEmployee)}>
                        Start work
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <h2>Team requests</h2>
            <ul>
              {requests.map((request) => (
                <li key={request.id}>
                  <strong>Service: {request.service}</strong>
                  <RequestDetails {...request} />
                  {activeEmployee === request.assignee && request.status === 'In Progress' && (
                    <>
                      <OutcomeForm
                        onComplete={(outcome, resolution) =>
                          handleCompleteRequest(request.id, outcome, resolution)
                        }
                      />
                      <ClarificationForm onAsk={(text) => handleAskQuestion(request.id, text)} />
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
