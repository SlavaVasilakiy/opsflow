import { useState, type ChangeEvent, type SubmitEvent } from 'react';

export default function AnswerForm({ onAnswer }: { onAnswer: (text: string) => void }) {
  const [answer, setAnswer] = useState('');
  const [showAnswerError, setShowAnswerError] = useState(false);

  function handleAnswerChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;
    setAnswer(value);
    setShowAnswerError(false);
  }

  function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const answerIsEmpty = answer.trim() === '';
    setShowAnswerError(answerIsEmpty);

    if (answerIsEmpty) return;

    onAnswer(answer);
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <label>
        Answer:
        <textarea value={answer} onChange={handleAnswerChange}></textarea>
      </label>
      {showAnswerError && <span>Answer is required</span>}
      <button>Send</button>
    </form>
  );
}
