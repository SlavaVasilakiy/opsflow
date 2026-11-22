# OpsFlow — MVP Business Requirements

Based on the [OpsFlow product vision](business-vision.md). This document defines the rules for the first release. It serves one organization and one internal IT team. The supported request type is help setting up a workplace service. The acceptance example is an employee who cannot set up company email on a new laptop.

## Goal and Scope

The requester can submit a request, see who is handling it, tell whether they need to act, and read the resolution. The IT team sees incoming requests, and the assignee manages the discussion and records the resolution on the same request details page.

The MVP includes a list of the requester's own requests, the team queue, request details, discussion, history, and the actions described below. Access requests and approvals, routing between teams, notifications outside the app, attachments, advanced search, and a separate team lead dashboard are candidates for later releases.

## Participants and Permissions

| Participant | What they can see | What they can do |
| --- | --- | --- |
| Requester | Their own requests in every status, including the discussion, history, and resolution | Create and add details to a request, answer a clarification question, cancel an open request, or reopen a completed request by returning it to the queue |
| IT team member | The shared queue and the team's request details in every status | Claim a request submitted by someone else. As the assignee, ask for clarification, return the request to the queue, or complete it. Return a request assigned to another team member to the queue if that assignee is unavailable |
| Employee with both roles | Their own requests as a requester and the team's requests as an IT team member | Requester permissions apply to their own requests. IT team member permissions apply to requests submitted by other employees |

An open request is queued, in progress, or awaiting clarification. The requester can add details in the discussion, and the assignee can ask for clarification. Participants use their organization's approved channels to share passwords and access codes.

## User Workflows

| Workflow | Steps | Result |
| --- | --- | --- |
| Create a request | The employee names the service and describes what they want to set up and what is blocking them | The request appears in the requester's list and the shared queue, where the team can claim it |
| Claim a request | An IT team member selects a request from the queue and assigns it to themselves | The request leaves the queue, and the requester sees the assignee's name |
| Clarify a request | The assignee asks a question, and the requester answers on the request details page | Work resumes with the same assignee after the reply. If the assignee cannot help without a reply, they can complete the request with an explanation |
| Complete a request | The assignee selects an outcome and describes the resolution | The requester sees who completed the request, whether the assignee was able to help, and any known next step |
| Return a request to the queue | The assignee returns the request if they can no longer handle it. If the assignee is unavailable, another IT team member can return it with an explanation | The team sees the request in the queue again and can claim it with its existing context |
| Cancel a request | The requester cancels an open request when they no longer need help | Work stops, and the requester can still open the request details to view its history |
| Reopen a request | The requester explains that the issue persists and returns the completed request to the queue | The team receives the same request with its discussion and previous resolution |

## Business Rules

### BR-01. Request Creation and Data

The service and description are required. The description explains the goal and what is blocking it. For all actions, empty text or text made up only of whitespace is treated as missing. On creation, the system assigns a unique number and records the requester and the creation date and time. The MVP workflow determines the request type and team. The initial status is “Queued.” The requester's list and the team queue show the same request.

### BR-02. Visibility and Permissions

Requesters can see their own requests. IT team members can see their team's requests. A requester outside the IT team cannot open or modify someone else's request, including through a direct link. IT team members can claim requests from other employees. If an IT team member submits a request, another team member can claim it. Only the current assignee can ask for clarification or complete the request. The assignee can also return their assigned request to the queue. If the assignee is unavailable, another IT team member can return the request to the queue. The person returning it determines that the assignee is unavailable and explains why. When an IT team member submits a request, they have requester permissions for that request.

### BR-03. Statuses and Next Actions

| Status | Who acts next | Assignee |
| --- | --- | --- |
| Queued | The IT team. A team member claims the request | Unassigned |
| In Progress | The assignee | One assignee |
| Awaiting Clarification | The requester answers the question. If work cannot continue without an answer, the assignee may complete the request with the outcome “Unable to Help” | The same IT team member who asked the question |
| Completed | The requester can read the resolution and reopen the request if needed | No active assignment. The resolution identifies who completed the request |
| Canceled | Work has ended | No active assignment. The history remains available |

The request details page shows the status, the assignee when assigned, and who needs to act next. The lists show the request number, service, and status. The requester can tell which requests need their reply. IT team members can see assignments and identify which of their requests require action. The team request list links to request details in every status. The shared queue shows only requests with the status “Queued.”

### BR-04. Allowed Transitions

| From | Action | Who | To | Condition or result |
| --- | --- | --- | --- | --- |
| Queued | Claim | IT team member | In Progress | The IT team member becomes the sole assignee |
| In Progress | Ask for clarification | Assignee | Awaiting Clarification | Question text is required. The assignment is retained |
| Awaiting Clarification | Reply | Requester | In Progress | Reply text is required. The assignment is retained |
| In Progress | Complete | Assignee | Completed | An outcome and resolution text are required |
| Awaiting Clarification | Complete without a reply | Assignee | Completed | If work cannot continue without an answer, the outcome “Unable to Help” is available. The resolution identifies the clarification that was missing |
| In Progress or Awaiting Clarification | Return to queue | Assignee, or another IT team member if the assignee is unavailable | Queued | An explanation is required. The current assignment is cleared |
| Queued, In Progress, or Awaiting Clarification | Cancel | Requester | Canceled | The current assignment is cleared, if there was one |
| Completed | Reopen | Requester | Queued | An explanation is required. The request number and history are retained |

The table defines the allowed transitions. A canceled request remains in the history with the status “Canceled.” Waiting for clarification does not change the status on its own. A requester's reply applies to the current unanswered question. A reply to a question that has already been closed is rejected, even if the request is awaiting clarification again. After a return to the queue, the old question remains in the discussion and the next action belongs to the team.

When actions conflict, the system checks the current status, assignment, and question associated with the reply. An action based on a previous assignment is rejected, even if the same IT team member claimed the request again. If two team members claim the same request at the same time, only one succeeds. When an action is rejected, the request and its history retain the result of the action already accepted, and the participant sees the current status.

### BR-05. Resolution

The two outcomes are “Assistance Provided” and “Unable to Help.” In both cases, the assignee records a brief resolution. For “Assistance Provided,” they explain what they did or what instructions they gave the requester. For “Unable to Help,” they explain why and include a next step if one is known. The requester sees the outcome, resolution text, the name of the IT team member who completed the request, and the completion time.

Completion requires no separate confirmation from the requester. If the issue persists, the requester can reopen the same request. The prior resolution remains in the history. After the request is completed again, its details show the latest resolution, and earlier resolutions remain available in the history.

### BR-06. Discussion and History

While the request is queued or in progress, the requester can add a message with further details. The message supplements the original description and leaves the status and assignment in place. While the request is awaiting clarification, the requester adds details by replying to the current question.

The request details page records creation, requester messages, questions and replies, status and assignment changes, explanations for returning and reopening, cancellations, and resolutions in chronological order. Each entry shows the participant and time. The discussion and earlier entries remain available through changes of assignee, completion, and reopening.

### BR-07. Public Demo

Visitors can follow the main workflow from a public link without a work account by switching between a fictional requester and a fictional IT team member. The same request persists when the visitor switches roles or reloads the page within the same demo session. Prepared examples let visitors try clarification and reopening. Each demo session keeps its own changes and can be reset to its starting data. The demo identifies the data as fictional and explains any simulated backend behavior. Links to the source code and a project overview with setup instructions are available alongside the demo.

### BR-08. Persistence and Recovery from Failure

After an action is confirmed as saved, the requester and IT team see the same current request the next time they view it, including its status, assignment, and history. The action and corresponding history entry are saved together.

If the system does not confirm that the action was saved, the participant sees a message and can retry using the data already entered. Resubmitting the same creation attempt, including by double-clicking, produces a single request with a single number.

## MVP Acceptance Criteria

| ID | Rule | Check and expected result |
| --- | --- | --- |
| AC-01 | BR-01 | The requester enters a service and description and creates a request. Their list and the IT team queue show the same request number and the status “Queued,” with no assignee. The request details show the requester and creation time. |
| AC-02 | BR-01 | The requester leaves each of the service and description fields blank in turn or enters only whitespace. Creation is rejected, the field that needs input is identified, and no request appears in either list. |
| AC-03 | BR-02 | Another employee outside the IT team tries to find the request in the list, open its direct link, and act on it. The request is absent from the list, and the employee cannot read or modify it. |
| AC-04 | BR-02, BR-03, BR-04 | An IT team member claims a request from another employee. Both participants see “In Progress” and the assignee's name. The request leaves the queue and remains accessible to the team. Another team member can read the request, while only the assignee can ask for clarification or complete it. An employee with both roles cannot claim their own request. |
| AC-05 | BR-04, BR-06 | Two IT team members claim the same request at the same time. The system creates one assignment and one history entry for the claim. The second team member sees the current status and assignment. |
| AC-06 | BR-03, BR-04, BR-06 | The assignee asks for clarification and enters a question. The requester sees in their list that a reply is needed and opens the question on the request details page. The assignee sees that the request is waiting for the requester. After the reply, the request returns to “In Progress” with the same assignee, who can see in the list that it needs their action again. The question and reply are visible on the request details page. |
| AC-07 | BR-04 | The assignee submits an empty clarification question, and the requester tries to submit an empty reply. Each attempt indicates that text is required and leaves the status and history in place. |
| AC-08 | BR-04, BR-05 | The assignee completes a request that is in progress. For “Assistance Provided,” the requester sees what was done. For “Unable to Help,” they see the reason and any known next step. In both cases, they see “Completed,” the name of the person who completed the request, and the time. Saving requires both an outcome and resolution text. |
| AC-09 | BR-03, BR-04, BR-06 | The assignee returns a request to the queue with an explanation, testing both “In Progress” and “Awaiting Clarification.” In each case, the same request reappears in the queue with no active assignee. The previous discussion remains visible, the team acts next, and a new assignee can claim the request. |
| AC-10 | BR-04, BR-06 | The requester cancels a separate request in each open status. Each request becomes “Canceled,” leaves the queue if present, and remains in the requester's list with its history. Claiming, replying to a clarification question, completing, and reopening are unavailable. |
| AC-11 | BR-03, BR-04, BR-05, BR-06 | After completion, the requester explains that the issue persists and reopens the request. The original number reappears in the queue without an active assignment, and the prior resolution is visible. Another team member claims and completes it with a new resolution. The details show the latest resolution, and the history shows both. |
| AC-12 | BR-04 | The assignee tries to return a request without an explanation, and the requester tries to reopen a completed request without an explanation. In each case, the system asks for an explanation and records no transition or history entry. |
| AC-13 | BR-04, BR-06 | The requester cancels a request while the assignee has an older version of the details page open. The system rejects an attempt to complete it from that page. The request stays canceled, no resolution is recorded, and the assignee sees the current status. |
| AC-14 | BR-06 | After a request is created, clarified, reassigned, and completed, the requester views its details again. Events and messages appear in chronological order with their participants and times, including the explanation for returning it to the queue and the resolution. |
| AC-15 | BR-03, BR-04, BR-05 | The request is awaiting clarification, and work cannot continue without a reply. The assignee can complete it only with “Unable to Help” and an explanation of what information was missing. The requester sees the resolution and can reopen the request. |
| AC-18 | BR-02, BR-04, BR-06 | The assignee is unavailable. Another IT team member returns the request from “In Progress” or “Awaiting Clarification.” A missing explanation prevents the transition. With an explanation, the request returns to the queue without an assignment, and the requester sees who returned it and why. An eligible team member can claim it. |
| AC-19 | BR-04, BR-06 | The requester opens a question but delays replying. In another tab, they reply, and the assignee asks a new question. The older tab's reply is rejected, the new question remains active, and no extra history entry appears. |
| AC-20 | BR-01, BR-06 | The requester adds a detail after creation, first on a queued request and then on a request in progress. On the request details page, the IT team member sees the original description and the new message with the requester and time. Status and assignment stay the same. |
| AC-21 | BR-08 | The requester reloads after creating a request, and an IT team member opens it separately. The team member changes the status. When the requester opens the details again, they see the current assignment and the history entry for the transition. If a transition fails to save, the previous status and history remain, and the entered explanation is available for retry. |
| AC-22 | BR-01, BR-08 | The requester submits the same creation attempt twice or retries it after losing confirmation. Their list and the queue show one request with one number and one creation entry. |
| AC-23 | BR-04, BR-06 | The assignee opens the request details, then uses another tab to return the request to the queue and claim it again. A completion attempt from the original tab is rejected. The new assignment and history remain, and no resolution is created. |

## Demo Acceptance Criteria

| ID | Rule | Check and expected result |
| --- | --- | --- |
| AC-16 | BR-07 | Without a work account, a visitor opens the public link, creates a request as the requester, switches to the IT team member, claims it, and records a resolution. After switching back and reloading in the same demo session, they see the same number, resolution, and name of the person who completed it. Prepared requests let the visitor try clarification and reopening. |
| AC-17 | BR-07 | Two visitors open independent demo sessions. Both make different changes to the same prepared example and see only their own changes. Resetting the first session restores its starting data and preserves the second visitor's changes. The demo entry shows that the data is fictional and identifies any simulated features. Links to the source code and setup instructions are available alongside it. |

## What to Validate with a Real IT Team

A shared queue and self-assignment are product hypotheses. Review recent setup requests to learn who picks them up, who can return a request when its assignee is unavailable, how long the team usually waits for clarification, and how often requesters ask for status updates separately. In a pilot, compare the share of requests with a recorded assignee and resolution and the frequency of separate status inquiries. Use the demo to test whether the workflow is clear and the team's own requests to evaluate its practical value.
