import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Request, User } from '../model/types';
import RequestDetails from './RequestDetails';
import TeamRequests from './TeamRequests';
import useRequests from '../model/useRequests';
import AnswerForm from './forms/AnswerForm';

export default function RequestsPage() {
  const [requestForm, setRequestForm] = useState({
    service: '',
    description: '',
  });
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [activeUser, setActiveUser] = useState<User | null>(null);
  const [showServiceError, setShowServiceError] = useState(false);
  const [showDescriptionError, setShowDescriptionError] = useState(false);
  const [searchText, setSearchText] = useState('');
  const {
    requests,
    claimRequest,
    completeRequest,
    askQuestion,
    answerQuestion,
    addRequest,
  } = useRequests(activeUser);

  function handleServiceChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    setRequestForm((previous) => ({ ...previous, service: value }));
  }

  function handleDescriptionChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;

    setRequestForm((previous) => ({ ...previous, description: value }));
  }

  function handleSearchTextChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;

    setSearchText(value);
  }

  function handleRequestFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const serviceIsEmpty = requestForm.service.trim() === '';
    const descriptionIsEmpty = requestForm.description.trim() === '';
    setShowServiceError(serviceIsEmpty);
    setShowDescriptionError(descriptionIsEmpty);

    if (serviceIsEmpty || descriptionIsEmpty) {
      return;
    }

    if (activeUser === null) return;

    const initialStatus = 'Queued';
    const newRequest: Request = {
      id: crypto.randomUUID(),
      author: activeUser,
      service: requestForm.service,
      description: requestForm.description,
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
          author: activeUser,
          createdAt: new Date().toISOString(),
          previousStatus: null,
          currentStatus: initialStatus,
        },
      ],
    };
    addRequest(newRequest);
    setRequestForm({ service: '', description: '' });
  }

  const operatorCreatedRequests = requests.filter((request) => request.author === 'Operator');

  const matchingRequests = operatorCreatedRequests.filter((request) =>
    request.service.toLocaleLowerCase().includes(searchText.toLocaleLowerCase()),
  );

  const queuedRequests = requests.filter((request) => request.status === 'Queued');

  return (
    <main>
      <div>
        <button onClick={() => setActiveUser('Operator')}>Operator</button>
        <button onClick={() => setActiveUser('Anna')}>Employee: Anna</button>
        <button onClick={() => setActiveUser('Vasya')}>Employee: Vasya</button>
      </div>
      {activeUser === 'Operator' && (
        <>
          <h1>Requests</h1>
          <h2>New request</h2>
          <form onSubmit={handleRequestFormSubmit}>
            <label>
              Service{' '}
              <input
                value={requestForm.service}
                onChange={handleServiceChange}
                aria-describedby={showServiceError ? 'serviceError' : undefined}
              />
            </label>
            {showServiceError && <span id='serviceError'>Service required</span>}
            <label>
              Description{' '}
              <textarea
                value={requestForm.description}
                onChange={handleDescriptionChange}
                aria-describedby={showDescriptionError ? 'descriptionError' : undefined}
              />
            </label>
            {showDescriptionError && <span id='descriptionError'>Description is required</span>}
            <button type='submit'>Send</button>
          </form>

          <label>
            Search services <input value={searchText} onChange={handleSearchTextChange} />
          </label>

          <h2>Your requests</h2>
          {operatorCreatedRequests.length === 0 && <p>Requests list empty</p>}

          {matchingRequests.length === 0 && operatorCreatedRequests.length > 0 && (
            <p>No matching requests found</p>
          )}

          {requests.length !== 0 && matchingRequests.length !== 0 && (
            <ul>
              {matchingRequests.map(
                (request) =>
                  request.author === 'Operator' && (
                    <li key={request.id}>
                      <strong>Service: {request.service}</strong>
                      <button onClick={() => setSelectedRequestId(request.id)}>View details</button>
                      {selectedRequestId === request.id && (
                        <>
                          <RequestDetails {...request} />
                          {request.status === 'Awaiting Clarification' && (
                            <AnswerForm onAnswer={(text) => answerQuestion(request.id, text)} />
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

      {activeUser !== 'Operator' && activeUser && (
        <>
          <section>
            <h2>IT queue</h2>
            {queuedRequests.length === 0 && <p>Queue is empty</p>}
            {queuedRequests.length > 0 && (
              <ul>
                {queuedRequests.map((request) => (
                  <li key={request.id}>
                    <strong>Service: {request.service}</strong>
                    <RequestDetails {...request} />
                    {request.author !== activeUser && (
                      <button onClick={() => claimRequest(request.id)}>Start work</button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            <TeamRequests
              requests={requests}
              activeUser={activeUser}
              onCompleteRequest={completeRequest}
              onAskQuestion={askQuestion}
            />
          </section>
        </>
      )}
    </main>
  );
}
