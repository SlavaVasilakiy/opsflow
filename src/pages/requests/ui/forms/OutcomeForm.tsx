import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Outcome } from '../../model/types';

export default function OutcomeForm({
  onComplete,
}: {
  onComplete: (outcome: Outcome, resolution: string) => void;
}) {
  const [outcome, setOutcome] = useState<Outcome>('');
  const [resolution, setResolution] = useState('');
  const [showOutcomeError, setShowOutcomeError] = useState(false);
  const [showResolutionError, setShowResolutionError] = useState(false);

  function handleOutcomeChange(event: ChangeEvent<HTMLSelectElement>) {
    const value = event.target.value;

    if (value === '' || value === 'Assistance Provided' || value === 'Unable to Help')
      setOutcome(value);
  }

  function handleResolutionChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;

    setResolution(value);
  }

  function handleOutcomeFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const outcomeIsEmpty = outcome === '';
    const resolutionIsEmpty = resolution.trim() === '';
    setShowOutcomeError(outcomeIsEmpty);
    setShowResolutionError(resolutionIsEmpty);

    if (outcomeIsEmpty || resolutionIsEmpty) {
      return;
    }

    onComplete(outcome, resolution);
  }

  return (
    <form onSubmit={handleOutcomeFormSubmit}>
      <label>
        Outcome
        <select value={outcome} onChange={handleOutcomeChange}>
          <option value=''>Select outcome</option>
          <option value='Assistance Provided'>Assistance Provided</option>
          <option value='Unable to Help'>Unable to Help</option>
        </select>
        {showOutcomeError && <span>Please select an outcome</span>}
      </label>

      <label>
        Resolution
        <textarea value={resolution} onChange={handleResolutionChange}></textarea>
        {showResolutionError && <span>Resolution required</span>}
      </label>
      <button>Complete</button>
    </form>
  );
}
