import { useState, type ChangeEvent, type SubmitEvent } from 'react';

export default function ClarificationForm({ onAsk }: { onAsk: (text: string) => void }) {
  const [note, setNote] = useState('');
  const [noteShowError, setNoteShowError] = useState(false);

  function handleNoteChange(event: ChangeEvent<HTMLTextAreaElement>) {
    const value = event.target.value;
    setNote(value);
    setNoteShowError(false);
  }

  function handleQuestionFormSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const noteIsEmpty = note.trim() === '';
    setNoteShowError(noteIsEmpty);

    if (noteIsEmpty) return;

    onAsk(note);
  }

  return (
    <form onSubmit={handleQuestionFormSubmit}>
      <label>
        Question:
        <textarea value={note} onChange={handleNoteChange}></textarea>
      </label>
      {noteShowError && <span>Question is required</span>}
      <button>Send question</button>
    </form>
  );
}
