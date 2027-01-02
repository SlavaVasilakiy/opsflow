import { useState, type ChangeEvent, type SubmitEvent } from 'react';

export default function AnswerForm({ onAnswer }: { onAnswer: (text: string) => void }) {
  const [answer, setAnswer] = useState('');
  const [answerShowError, setAnswerShowError] = useState(false);

  function handleAnswerChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;
    setAnswer(value);
    setAnswerShowError(false);
  }

  function handleFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const answerIsEmpty = answer.trim() === '';
    setAnswerShowError(answerIsEmpty);

    if (answerIsEmpty) return;

    onAnswer(answer);
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <label>
        Answer:
        <textarea value={answer} onChange={handleAnswerChange}></textarea>
      </label>
      {answerShowError && <span>Answer is required</span>}
      <button>Send</button>
    </form>
  );
}
