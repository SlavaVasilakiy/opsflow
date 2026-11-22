# OpsFlow — MVP Functional Requirements

Based on the [MVP business requirements](mvp-business-requirements.md). The workspace serves one organization and one IT team. The supported request type is help setting up a workplace service. The action and field names in this document describe their purpose and serve as guidance for the interface.

## 1. Access and Request Lists

**FR-01. Request access.** The system identifies the current participant, whether they belong to the IT team, and their relationship to the request. Employees see their own requests in every status. IT team members also see their team's requests in every status. The same rules apply when opening request details from a direct link. If the participant lacks access, the system indicates that the request details are unavailable without revealing their contents.

**FR-02. Action permissions.** The system offers the actions the participant can perform on the current request in its current status. When a participant performs an action, the system checks their identity again and applies the rules in section 3 to the current request data. IT team members act as requesters on their own requests. They can cancel those requests as requesters. Claiming them or returning them to the queue on behalf of the team is unavailable.

**FR-03. Requester's list.** The system shows all requests submitted by the current requester and lets them open each one. Each row shows the number, service, and status. A request with the status “Awaiting Clarification” shows “Your reply is needed.” Completed and canceled requests remain available from the same list.

**FR-04. Shared queue.** The system shows the IT team requests with the status “Queued.” Each row shows the number, service, and status. By default, requests that entered the queue earlier appear first. For a returned or reopened request, ordering uses the most recent time it entered the queue. Rows with the same queue entry time retain a stable order. Claiming or canceling a request removes it from the queue after the action is saved.

**FR-05. Team request list.** IT team members can open any request on the team's list, including completed and canceled requests. Each row shows the number, service, status, and current assignee, if assigned. IT team members can distinguish requests assigned to them that are in progress from those waiting for the requester's reply. The shared queue and full team list may use the same view with different sets of rows.

**FR-06. Loading and refresh.** When a participant opens a list or request details, the system loads data for the current workspace. It distinguishes loading, an empty list, and a loading error. The participant can retry after a loading error. After an action is confirmed as saved, the affected details and lists reflect the new status. Other participants see the change the next time they open or refresh the view.

## 2. Request Creation and Details

**FR-07. Data entry.** A workspace participant can open the request form. The form asks for the workplace service name and a description of what the requester wants to set up and what is blocking them. Both fields are required. For all actions, required text made up only of whitespace is treated as empty. For invalid input, the system identifies the field and retains the entered values. When participants enter a description or message, the system reminds them to use their organization's approved channels to share passwords and access codes.

**FR-08. Request creation.** After successful submission, the system assigns a request number unique within the workspace, records the requester and creation time, and sends the request to the IT team queue. The initial status is “Queued,” with no assignee. The requester receives the number and can open the request details. The requester's list and the team queue show the same request. FR-26 governs resubmission of the same attempt.

**FR-09. Request details.** The request details show the number, workplace service, original description, requester, creation time, status, current assignee if assigned, and next action under FR-10. The discussion, history, and resolutions are also available. Returning a request to the queue, canceling it, and reopening it preserve the request number and original details. Details added later appear as separate messages.

**FR-10. Status and next action.**

| Status | What the details show | Current assignment |
| --- | --- | --- |
| Queued | The request is waiting for an IT team member to claim it | Unassigned |
| In Progress | The assignee needs to act next | Exactly one assignee |
| Awaiting Clarification | The request is waiting for the requester to answer the current question | Exactly one assignee, the IT team member who asked the question |
| Completed | The resolution is available. The requester can reopen the request | No active assignment. The resolution identifies who completed the request |
| Canceled | Work has ended, and the history is available | Unassigned |

## 3. Request Actions

| ID | Action | Who can act and when | Input | Result after saving |
| --- | --- | --- | --- | --- |
| FR-11 | Claim | An IT team member on a request submitted by someone else with the status “Queued” | No additional fields | The status becomes “In Progress.” The request is assigned to the team member who claimed it and leaves the queue |
| FR-12 | Add details | The requester while the request is “Queued” or “In Progress” | Message text | The discussion shows the message, the requester's name, and the time. The status and assignment are retained |
| FR-13 | Ask for clarification | The current assignee while the request is “In Progress” | Question text | The status becomes “Awaiting Clarification,” and the question is marked as awaiting a reply. The assignee stays the same |
| FR-14 | Reply to a clarification question | The requester while the request is “Awaiting Clarification,” in response to the current question | Reply text | The reply is linked to the question, and the wait ends. The status becomes “In Progress” with the same assignee |
| FR-15 | Return to queue | The current assignee while the request is “In Progress” or “Awaiting Clarification” | Explanation | The status becomes “Queued,” and the current assignment is cleared. If a question was awaiting an answer, it stays in the history and is no longer pending |
| FR-16 | Return to queue when the assignee is unavailable | Another member of the same IT team who is not the requester, while the request is “In Progress” or “Awaiting Clarification” | Explanation of why the assignee is unavailable | The status becomes “Queued,” and the current assignment is cleared. Any pending question remains in the history and is no longer active. The history shows who returned the request and their explanation |
| FR-17 | Complete | The current assignee while the request is “In Progress” | Outcome and resolution text | The status becomes “Completed,” the resolution is saved, and the current assignment is cleared |
| FR-18 | Complete without a reply | The current assignee while the request is “Awaiting Clarification,” when work cannot continue without an answer | Resolution text explaining what clarification was missing. The system sets the outcome to “Unable to Help” | The status becomes “Completed,” the resolution is saved, the wait for a reply ends, and the current assignment is cleared |
| FR-19 | Cancel | The requester while the request is “Queued,” “In Progress,” or “Awaiting Clarification” | Confirmation of cancellation | The status becomes “Canceled,” the current assignment is cleared, and any wait for a reply ends. The request details and history remain available for viewing |
| FR-20 | Reopen | The requester while the request is “Completed” | Explanation of why further work is needed | The same request returns to “Queued” without an assignment. The previous resolution and discussion remain available |

Only the actions in the table can change a request's status. The text fields in the table are required. Rejected input leaves the request in its current status. For FR-16, the team member returning the request determines that the assignee is unavailable and records the reason. For FR-18, the assignee decides whether to complete the request. Waiting for a reply does not change the status on its own. If the requester declines to confirm cancellation, the request and history stay as they were. After confirmed cancellation, the details remain available for viewing in the final status “Canceled.”

## 4. Resolutions, Discussion, and History

**FR-21. Resolution fields and display.** The two outcomes for standard completion are “Assistance Provided” and “Unable to Help.” For “Assistance Provided,” the form asks what the assignee did or what instructions they gave. For “Unable to Help,” the form asks for the reason and a next step if known. The system saves the outcome, text, the name of the team member who completed the request, and the time. Saving the resolution completes the request without separate confirmation from the requester. After reopening, the prior resolution is labeled as the outcome of the previous round of work. After the request is completed again, the details show the latest resolution and the history retains the earlier ones.

**FR-22. Discussion.** The system shows messages from requesters, questions from IT team members, and replies from requesters in the order recorded. While a request is “Awaiting Clarification,” the current question is highlighted and the “Reply” action applies to that question. If the request is returned to the queue, completed, or canceled, the question remains available to read in the discussion.

**FR-23. Action history.** The system records one entry for each successful action, with the participant and time. A claim entry records the change to “In Progress” and the new assignment together. The history includes creation, messages, questions and replies, changes to status and assignment, explanations for returns and reopening, resolutions, and cancellations. When the status or assignment changes, the entry shows both the previous and new values. Entries remain available in the order in which the actions were performed, including after reassignment or reopening. A rejected attempt creates no entry.

## 5. Saving, Conflicts, and Retries

**FR-24. Consistent saving.** The request changes and corresponding history entry are saved together. The system confirms success after saving. If two participants try to claim the same request at the same time, only one succeeds. If an operation fails to save, it leaves the status, assignment, discussion, resolution, and history unchanged.

**FR-25. Actions from an outdated view.** The system compares the action's context with the current request. For actions by the assignee and returns initiated when the assignee is unavailable, it checks the status and the specific assignment. For a reply, it checks the specific unanswered question. Matching the status or assignee's name is insufficient if the assignment was removed and created again. The system rejects a conflicting action, explains what happened, and shows the participant the current data they can access. An old completion form cannot change a canceled request or complete a new assignment. A reply to a previous question does not end the wait for a new one.

**FR-26. Resubmitting the same attempt.** The system shows that submission is in progress while it waits for the result. Resubmitting the same attempt, including by double-clicking or retrying after losing confirmation, produces at most one result. If the attempt was already saved, the system confirms it and shows the participant the current data they can access. For creation, it returns the number already assigned. A retry adds no second message, resolution, or history entry, even if the request has since changed status. The requester can deliberately create a separate request with the same service and description.

**FR-27. Recovery after an error.** For invalid input, the system explains what to correct. After a failure or a lost confirmation, it shows a message and keeps the entered data in the open form for retry. When an action conflicts with the current request, the system shows what changed and determines which actions are available again. Retrying a failed submission uses the original attempt. A new action after a conflict starts from the current request details.

## 6. Public Demo

**FR-28. Entry and project information.** The public link opens the demo without a work account. The entry page identifies the data as fictional, explains which features are simulated if applicable, and shows where to find the source code and a project overview with setup instructions.

**FR-29. Roles and prepared examples.** The demo includes a fictional requester and a fictional member of one IT team. Visitors can create a request as the requester, claim and complete it as the team member, and read the resolution after switching back. The starting data includes a request with a question from that team member and a completed request with a resolution. The same requester can reopen the completed request.

**FR-30. Persistence within a demo session.** Switching between fictional participants changes the available lists and actions under FR-01 and FR-02. Saved changes, request numbers, and history are shared across roles within that demo session. Reloading the page within the session opens its current data. Changes to a prepared example in one demo session do not affect it in another. The demo has its own data, and actions in it do not affect the organization's workspace.

**FR-31. Resetting a demo session.** Visitors can reset their current demo session. Before reset, the system explains that the session's changes will be removed and asks for confirmation. Declining keeps the changes. Confirming restores the starting examples and removes the requests and changes made in that session. Other demo sessions retain their data. An unfinished action started before reset cannot restore the removed data.

## 7. Business Rules and Acceptance Traceability

The table covers every acceptance criterion in the business requirements. Team workflows require a requester, another employee who cannot access that requester's requests, and two members of the same IT team. Testing demo isolation requires two independent demo sessions.

| Criterion | Business rules | Functional requirements | What to verify |
| --- | --- | --- | --- |
| AC-01 | BR-01 | FR-03, FR-04, FR-07, FR-08, FR-09 | One request number and the same initial status in the details and both lists |
| AC-02 | BR-01 | FR-07, FR-08 | A blank or whitespace-only field shows a field error and creates no record |
| AC-03 | BR-02 | FR-01, FR-02, FR-03 | Someone else's request is unavailable in the list, through a direct link, and when attempting to act |
| AC-04 | BR-02, BR-03, BR-04 | FR-02, FR-04, FR-05, FR-09, FR-10, FR-11, FR-13, FR-17 | An assignee appears and the request leaves the queue. Another team member can read the details. Only the assignee can ask for clarification or complete the request. Team members cannot claim their own requests |
| AC-05 | BR-04, BR-06 | FR-11, FR-23, FR-24, FR-25 | Simultaneous claims create one assignment and one history entry |
| AC-06 | BR-03, BR-04, BR-06 | FR-03, FR-05, FR-10, FR-13, FR-14, FR-22 | The request moves into and out of “Awaiting Clarification,” the lists show who needs to act, and the same assignee remains |
| AC-07 | BR-04 | FR-07, FR-13, FR-14, FR-23, FR-27 | An empty question or reply leaves the history and status in place |
| AC-08 | BR-04, BR-05 | FR-17, FR-21, FR-24, FR-27 | Both outcomes are available. The outcome and text are required. The requester sees the resolution, name, and time |
| AC-09 | BR-03, BR-04, BR-06 | FR-04, FR-10, FR-11, FR-15, FR-22, FR-23 | Returning a request from “In Progress” or “Awaiting Clarification” clears the assignment and retains the discussion |
| AC-10 | BR-04, BR-06 | FR-02, FR-03, FR-04, FR-10, FR-19, FR-23 | Cancellation from every open status takes the request out of the queue. Its history remains available in the details |
| AC-11 | BR-03, BR-04, BR-05, BR-06 | FR-04, FR-09, FR-11, FR-17, FR-20, FR-21, FR-23 | Reopening preserves the original number and resolution. Both resolutions are available after completion again |
| AC-12 | BR-04 | FR-07, FR-15, FR-20, FR-23, FR-27 | Returning or reopening a request without an explanation is rejected |
| AC-13 | BR-04, BR-06 | FR-19, FR-23, FR-24, FR-25 | Cancellation persists and completion from an outdated view is rejected |
| AC-14 | BR-06 | FR-09, FR-22, FR-23 | Discussion and history appear in order, with participants and times |
| AC-15 | BR-03, BR-04, BR-05 | FR-10, FR-18, FR-20, FR-21 | Completing a request manually without clarification requires “Unable to Help” and an explanation |
| AC-16 | BR-07 | FR-08, FR-11, FR-17, FR-21, FR-28, FR-29, FR-30 | The full workflow is available from the public link. The resolution survives switching roles and reloading. Prepared examples cover clarification and reopening |
| AC-17 | BR-07 | FR-28, FR-30, FR-31 | Changes to a shared starting example stay isolated. Reset affects only the current session. Links and demo information are available |
| AC-18 | BR-02, BR-04, BR-06 | FR-02, FR-04, FR-16, FR-23, FR-27 | A colleague returns the request with an explanation. The history shows who did it and why |
| AC-19 | BR-04, BR-06 | FR-14, FR-22, FR-23, FR-25 | A reply to the old question is rejected, and the new question remains unanswered |
| AC-20 | BR-01, BR-06 | FR-09, FR-12, FR-22, FR-23 | The requester can add details before and after the claim while retaining the original description and status |
| AC-21 | BR-08 | FR-06, FR-23, FR-24, FR-27 | Both participants see confirmed changes. A failed save preserves previous data and keeps the entered text available for retry |
| AC-22 | BR-01, BR-08 | FR-08, FR-23, FR-26, FR-27 | Double submission or retry after lost confirmation produces one request number and one creation entry |
| AC-23 | BR-04, BR-06 | FR-11, FR-15, FR-17, FR-23, FR-25 | The same IT team member claims the request again, and the action against the previous assignment is rejected |

### Additional Functional Checks

| ID | Requirements | Check |
| --- | --- | --- |
| FC-01 | FR-04 | A team member claims an older request and returns it after a different request has entered the queue. The returned request comes after the one already waiting. Reloading preserves the order of unchanged rows. |
| FC-02 | FR-06 | Loading the list fails. The system offers a retry. After successfully loading a list with no records, the system shows the empty-list state. |
| FC-03 | FR-19, FR-23, FR-31 | The requester declines to confirm cancellation, and a demo visitor declines to confirm reset. Requests and their histories stay as they were in both cases. |
| FC-04 | FR-14, FR-23, FR-26, FR-27 | The requester's reply is saved, but confirmation is lost. Retrying confirms the reply. The discussion shows one reply, and the history shows one transition back to “In Progress.” |
| FC-05 | FR-30, FR-31 | An action starts before the demo session is reset, and its result arrives afterward. The reset session shows the starting examples. The earlier attempt does not restore the removed data. |
