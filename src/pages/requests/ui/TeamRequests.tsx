import type { Employee, Outcome, Request } from '../model/types';
import ClarificationForm from './forms/ClarificationForm';
import OutcomeForm from './forms/OutcomeForm';
import RequestDetails from './RequestDetails';

type TeamRequestsProps = {
  requests: Request[];
  activeEmployee: Employee;
  onCompleteRequest: (id: string, outcome: Outcome, resolution: string) => void;
  onAskQuestion: (id: string, text: string) => void;
};

export default function TeamRequests({
  requests,
  activeEmployee,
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
            {activeEmployee === request.assignee && request.status === 'In Progress' && (
              <>
                <OutcomeForm
                  onComplete={(outcome, resolution) =>
                    onCompleteRequest(request.id, outcome, resolution)
                  }
                />
                <ClarificationForm onAsk={(text) => onAskQuestion(request.id, text)} />
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
