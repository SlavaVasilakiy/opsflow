import { useState, type ChangeEvent, type SubmitEvent } from 'react';

export default function QuestionForm({
  onAskQuestion,
}: {
  onAskQuestion: (text: string) => void;
}) {
  const [questionText, setQuestionText] = useState('');
  const [showQuestionError, setShowQuestionError] = useState(false);

  function handleQuestionTextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;
    setQuestionText(value);
    setShowQuestionError(false);
  }

  function handleQuestionFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const questionTextIsEmpty = questionText.trim() === '';
    setShowQuestionError(questionTextIsEmpty);

    if (questionTextIsEmpty) return;

    onAskQuestion(questionText);
  }

  return (
    <form onSubmit={handleQuestionFormSubmit}>
      <label>
        Question:
        <textarea value={questionText} onChange={handleQuestionTextChange}></textarea>
      </label>
      {showQuestionError && <span>Question is required</span>}
      <button>Send question</button>
    </form>
  );
}
