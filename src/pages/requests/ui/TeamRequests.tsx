import type { Outcome, Request, User } from '../model/types';
import QuestionForm from './forms/QuestionForm';
import OutcomeForm from './forms/OutcomeForm';
import RequestDetails from './RequestDetails';

type TeamRequestsProps = {
  requests: Request[];
  activeUser: User | null;
  onCompleteRequest: (id: string, outcome: Outcome, resolution: string) => void;
  onAskQuestion: (id: string, text: string) => void;
};

export default function TeamRequests({
  requests,
  activeUser,
  onCompleteRequest,
  onAskQuestion,
}: TeamRequestsProps) {
  return (
    <>
      <h2>Team requests</h2>
      <ul>
        {requests.map((request) => (
          <li key={request.id}>
            <strong>Service: {request.service}</strong>
            <RequestDetails {...request} />
            {activeUser === request.assignee && request.status === 'In Progress' && (
              <>
                <OutcomeForm
                  onComplete={(outcome, resolution) =>
                    onCompleteRequest(request.id, outcome, resolution)
                  }
                />
                <QuestionForm onAskQuestion={(text) => onAskQuestion(request.id, text)} />
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
