import type { Request } from '../model/types';

export default function RequestDetails(request: Request) {
  return (
    <>
      <p>Descripton: {request.description}</p>
      <p>Status: {request.status}</p>
      {request.assignee && <p>Assigned to: {request.assignee}</p>}
      <p>Author ID: {request.authorId}</p>
      <p>ID: {request.id}</p>
      {request.question && (
        <>
          <p>Question</p>
          <p>Question author: {request.question.author}</p>
          <p>Question text: {request.question.text}</p>
          <p>Question ID: {request.question.id}</p>
          <p>Date: {request.question.createdAt}</p>
        </>
      )}
      {request.answer && request.question && request.answer.questionId === request.question.id && (
        <>
          <p>Answer: {request.answer.text}</p>
          <p>Author: {request.answer.author}</p>
          <p>Date: {request.answer.createdAt}</p>
        </>
      )}
      {request.status === 'Completed' && (
        <>
          <p>Outcome: {request.outcome}</p>
          <p>Resolution: {request.resolution}</p>
          <p>Completed by: {request.completedBy}</p>
          <p>Completed at: {request.completedAt}</p>
        </>
      )}
    </>
  );
}
