import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Request, Employee } from '../model/types';
import RequestDetails from './RequestDetails';
import TeamRequests from './TeamRequests';
import useRequests from '../model/useRequests';
import AnswerForm from './forms/AnswerForm';

export default function RequestsPage() {
  const [requestForm, setRequestForm] = useState({
    serviceName: '',
    requestDescription: '',
  });
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [activeEmployee, setActiveEmployee] = useState<Employee>(null);
  const [showServiceError, setShowServiceError] = useState(false);
  const [showDescriptionError, setShowDescriptionError] = useState(false);
  const [searchText, setSearchText] = useState('');
  const {
    requests,
    handleStartWork,
    handleCompleteRequest,
    handleAskQuestion,
    addRequest,
    handleAnswerQuestion,
  } = useRequests(activeEmployee);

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

    if (activeEmployee === null) return;

    const initialStatus = 'Queued';
    const newRequest: Request = {
      id: crypto.randomUUID(),
      authorId: activeEmployee,
      service: requestForm.serviceName,
      description: requestForm.requestDescription,
      status: initialStatus,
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
          author: activeEmployee,
          createdAt: new Date().toISOString(),
          previousStatus: null,
          currentStatus: initialStatus,
        },
      ],
    };
    addRequest(newRequest);
    setRequestForm({ serviceName: '', requestDescription: '' });
  }

  const operatorRequests = requests.filter((request) => request.authorId === 'Operator');

  const matchingRequests = operatorRequests.filter((request) =>
    request.service.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );

  const itQueuedRequests = requests.filter((request) => request.status === 'Queued');

  function handleEmployeeChange(employee: Employee) {
    setActiveEmployee(employee);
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
                      {selectedRequestId === request.id && (
                        <>
                          <RequestDetails {...request} />
                          {request.status === 'Awaiting Clarification' && (
                            <AnswerForm
                              onAnswer={(text) => handleAnswerQuestion(request.id, text)}
                            />
                          )}
                        </>
                      )}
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
            <TeamRequests
              requests={requests}
              activeEmployee={activeEmployee}
              onCompleteRequest={handleCompleteRequest}
              onAskQuestion={handleAskQuestion}
            />
          </section>
        </>
      )}
    </main>
  );
}
