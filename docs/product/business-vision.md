# OpsFlow — Product Concept and Vision

## Document Status

This document defines the vision for OpsFlow and the workflow for its first release. It provides the basis for the business requirements. The workflow and MVP scope have been selected for design. The needs of real teams and the benefits of adoption still need validation.

## 1. Overview

OpsFlow is a web application for managing internal work requests between employees and teams.

Employees will be able to submit requests, hand them over for action, track their progress, and keep the discussion with each request through completion.

The project has two goals.

- Explore a clear business problem and build a solution in stages.
- Develop practical React skills, then learn backend development by extending the same product.

The long-term goal is a working application with a public demo and source code that others can study.

## 2. Context and Problem Hypothesis

Employees may ask other teams for access to services, document reviews, help with setup, or assistance with workplace issues. These requests may arrive through direct messages, email, group chats, or other channels.

The hypothesis is that spreading requests across channels creates several problems.

- Requesters may be unsure who is handling a request or how far the work has progressed.
- IT team members may lack a complete view of incoming requests and their context.
- Clarifications and decisions may remain scattered across separate conversations.
- Team leads may struggle to spot delays and direct the team's attention.

OpsFlow aims to provide a single workspace for tracking requests and the actions taken on them.

Research with potential users should establish how often these problems occur, how much they matter, and where existing processes and tools fall short.

## 3. Target Audience

### Initial Target Team

The first release is designed for one internal IT team that helps employees of one organization set up workplace services. A typical request is help setting up company email on a new laptop. After validating this workflow, the project can explore whether OpsFlow fits other teams and industries.

### Roles

**Requester.** An employee who needs help or work from another team. The requester describes what they need and follows the request's progress.

**IT team member.** An employee who reviews incoming requests, asks for details, and handles the work. The team member needs to see incoming requests and follow them through to an outcome.

**Team lead.** A potential user in later releases. The team lead may need an overview of the team's work to spot delays and see which requests need attention.

The same person can act as a requester on one request and as an IT team member on another. The rules for the first release are described below.

## 4. First-Release Workflow

1. The employee creates a request, names the workplace service, and describes what they want to set up and what is blocking them. The request appears immediately in the requester's list and the IT team's queue.
2. An IT team member claims the request from the queue and becomes its assignee. The requester sees the assignee's name and the current status.
3. If the assignee needs more information, they ask a specific question on the request details page. The status changes to “Awaiting Clarification,” and the requester sees that a reply is needed. The reply moves the request back to “In Progress” with the same assignee.
4. The assignee completes the request and records a brief resolution. If they could not help, they explain why and include a next step if one is known. The requester reads the resolution on the request details page.

### Handling Rules

- The queue is visible to the entire IT team. A team member can claim a request and become its sole assignee. If the assignee can no longer handle it, they return it to the queue with an explanation, and responsibility goes back to the team.
- Requesters see their own requests. IT team members see the shared queue and their team's requests. The assignee handles the request, and the requester answers clarification questions.
- If the issue persists, the requester can reopen a completed request by returning it to the queue with an explanation. The discussion and previous resolution are retained. The next person to claim the request becomes its assignee.
- The requester can cancel a request while it is queued, in progress, or awaiting clarification. Cancellation ends work on the request. The request remains available in the history.
- The request details page retains the discussion, resolutions, and history of status and assignment changes. Participants use their organization's approved channels to share passwords and access codes.

## 5. Expected Value

### For Requesters

- A clear way to submit a request.
- Visibility into the request's current status.
- Access to the discussion and resolution in the context of the request.

### For IT Team Members

- One place to review incoming requests.
- Access to the descriptions and clarifications needed for the work.
- A way to record progress and the resolution.

### For Team Leads

- An overview of the team's current requests.
- A way to spot requests that need attention.
- A starting point for analyzing workload and recurring issues.

OpsFlow is expected to reduce uncertainty and make requests easier to track. Shorter handling times, fewer lost requests, and other measurable effects still need validation.

## 6. MVP Scope

- Request creation and a list of the requester's own requests.
- A shared IT team queue and the ability to claim a request.
- A request details page with the current status, assignee, discussion, and history.
- The ability to ask for and provide clarification, complete a request with a resolution, return it to the queue, or cancel it under the workflow rules.

The five statuses for this workflow are “Queued,” “In Progress,” “Awaiting Clarification,” “Completed,” and “Canceled.” The acceptance goal is for the requester and IT team member to complete the workflow and understand who needs to act next or what the outcome was.

## 7. Scope Boundaries

The first release supports one request type and one team. Access requests and approvals, routing between teams, notifications outside the app, attachments, advanced search, and a separate team lead dashboard are candidates for later releases.

A workflow builder, integrations, analytics, support for multiple organizations, higher capacity, and a commercial model can be considered when a specific need arises.

## 8. Public Demo and Portfolio

A public interactive demo is planned. A visitor creates a fictional request as a requester, switches to an IT team member, claims the request, and records a resolution. After switching back to the requester, the visitor can see who handled the request and what the outcome was. A prepared example lets the visitor try clarification and reopening.

The demo uses fictional data. Each visitor's actions are isolated, and the demo data can be reset to its starting state. The design phase will determine how isolation and reset work. The demo identifies any simulated backend behavior and any other applicable limitations.

The demo will link to the source code and a project overview. The overview will describe the problem, implemented workflows, technical decisions, and setup instructions. The demo shows what the project can do and demonstrates development skills. Value for a real team is evaluated separately.

## 9. Learning Goals and Development

OpsFlow is developed in small stages. Each stage should produce a working result and teach a specific topic.

Proposed learning sequence.

1. React components, props, state, events, and forms.
2. User workflows, including search, filtering, status changes, and validation.
3. Data persistence, API integration, loading states, and error handling.
4. Interface quality through accessibility, responsive design, testing, and targeted optimization.
5. Backend logic, APIs, and databases.
6. Preparing a public demo and documentation, then extending the product.

Next.js may be explored and adopted in a later stage if it fits the learning goals and product needs. Technologies and architecture are chosen as those needs arise.

## 10. Hypotheses and Validation

- **Problem.** Requests for help setting up services are frequent enough for requesters and IT team members to encounter lost context or unclear ownership. Review several recent requests with an employee and an IT team member. Find out where each request arrived, who picked it up, where the resolution was recorded, and how many times the requester asked for a status update separately.
- **Workflow.** A shared queue and self-assignment suit at least one real IT team. Find out who distributes requests today, how the team transfers work when an assignee is unavailable, and what the team's existing tools already handle.
- **Workflow clarity.** After trying the demo, the requester can find the assignee and resolution independently. The IT team member can identify which requests need their attention. Test both the main workflow and the clarification example.
- **Value in practice.** If a pilot becomes possible, compare the share of requests with a clear assignee and recorded resolution, as well as the number of separate status inquiries, with the current process. Set targets after measuring the current process.

Market demand and willingness to pay can be validated separately if the project takes on a commercial goal.

## 11. Next Step

Use the selected workflow to produce a separate business requirements document. It should specify required request data, participant permissions, valid status transitions, and acceptance criteria for the main workflow and its variations. Validation findings may refine those requirements.
