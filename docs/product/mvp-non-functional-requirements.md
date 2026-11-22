# OpsFlow — MVP Non-Functional Requirements

Based on the [product vision](business-vision.md), [business requirements](mvp-business-requirements.md), and [functional requirements](mvp-functional-requirements.md). The performance targets, data volumes, and browser coverage below are defined for MVP acceptance. Verify them on a release build.

## 1. Acceptance Profiles

| Profile | Data and participants | Where to test |
| --- | --- | --- |
| Demo | The standard fictional examples, with a requester and an IT team member in one demo session. Isolation checks require two independent demo sessions | The published demo. Reproduce failures on an equivalent test build |
| Workspace | One organization and one IT team. Use 500 requests, with 100 in the queue and at least 50 in the requester's list used for the measurement. Descriptions contain 200–500 characters. Include a request with 100 history entries. Permission checks require a requester, another employee, and two IT team members | A workspace test build with user accounts and persistent data configured |

Common requirements apply to both profiles. Verify the workspace on its own build and data. If only the demo is ready for release, record the workspace profile as “Not tested.” Refine the pilot workload after gathering data from a real team.

## 2. Performance

**NFR-01. First demo visit.** P95 is no more than **3 s** from opening the public link to the point where the page identifies itself as a demo and lets the visitor start creating a request. Start with a new demo session and a cold asset cache.

**NFR-02. Loading and saving.** With a warm asset cache, P95 is no more than **2 s** for each of the requester's list, the queue, and the request details page. Measure from selecting the view or request until current data is visible and actions allowed for the participant are available. P95 is no more than **2 s** for each of creating, claiming, and completing a request, from submission to visible confirmation and the current status. While a result is pending, the interface indicates that submission is in progress.

**Measurement conditions.** Use a release build in desktop Chrome with a viewport width of 1280 CSS pixels. Limit download to 10 Mbps and upload to 2 Mbps, with 100 ms of additional round-trip latency. Record the build, browser, and OS versions and the device specifications. Run 20 attempts per operation in the applicable profile. P95 is the 19th value after sorting the 20 measurements from lowest to highest. A technical failure in a series while the network is working causes the series to fail.

For the workspace profile, repeat the NFR-02 measurements on different requests. For each measurement, run two batches of 10 actions that start at the same time. Use permitted actions and a fresh request for each write attempt. NFR-03 covers simultaneous actions on the same request.

## 3. Data Integrity and Recovery

**NFR-03. Consistent changes.** A successful action and its history entry appear together. If two participants claim a request at the same time, only one becomes the assignee. Retrying the same submission produces one result. Actions against an old assignment or question leave the current request unchanged. Required checks cover creation, replies to clarification questions, simultaneous claims, and cancellation during completion.

**NFR-04. Feedback during failures.** If a read or submission in the active tab is still unconfirmed after **10 s**, the interface stops waiting and offers a retry. The text already entered remains in the open form. If confirmation is lost, the interface reports that the result is unknown. A confirmed error is shown as soon as it is detected. After recovery, retrying the same operation follows FR-26 and shows the actual result.

**NFR-05. Durability of confirmed data.** Reloading the demo within the same session preserves the request number, status, assignment, discussion, resolutions, and history. In the workspace profile, the same data survives signing in again and a normal restart of the environment that stores it. Run the restart check on a test copy with fictional data.

## 4. Security and Privacy

**NFR-06. Permission checks.** In the workspace, the system checks permissions on every read and write using the current participant, their team membership, and the request status. Hiding an action in the interface does not change permissions. If access is denied, the system reveals no request content the participant is unauthorized to see. The status and history stay as they were.

**NFR-07. Demo isolation.** The public demo uses fictional data separate from the workspace. Two independent demo sessions can modify the same starting example and see only their own changes. A reset clears only the current demo session. An action started before reset cannot restore the removed data afterward.

**NFR-08. Secure transport.** Published pages and data requests use HTTPS with a valid certificate. Opening the public address over HTTP redirects to HTTPS. Forms and data requests use HTTPS from the start. The HTTPS pages also load application resources over a secure connection.

**NFR-09. User-entered text and confidential data.** Descriptions, messages, explanations, and resolutions are displayed as plain text. Markup characters in submitted text do not become page elements. Starting examples, public files, and setup instructions use fictional request data and sample settings without live secrets. Technical diagnostics exclude passwords, tokens, and request content, including field values.

## 5. Compatibility and Accessibility

**NFR-10. Browsers and screen sizes.** The main workflow is available in stable versions of desktop Chrome and Firefox and in Safari on iOS. Record the actual browser and OS versions in the test report. At viewport widths of 320, 390, 768, and 1280 CSS pixels, participants can open lists and request details, fill out forms, and perform available actions without horizontal page scrolling or loss of required information. On desktop, information and actions remain accessible at 200% zoom.

**NFR-11. Keyboard and focus.** Participants can use the keyboard to open lists and request details, submit forms, interact with confirmation dialogs, switch roles in the demo, and reset the demo. Focus follows the workflow, remains visible, and the focused element is never fully obscured. A participant can exit a dialog by keyboard. When it closes, focus returns to the control that opened it, if available, or to the next logical control.

**NFR-12. Readability and feedback.** Statuses, required fields, and errors are conveyed in text. Color may reinforce the message. The contrast ratio is at least **4.5:1** for normal text and **3:1** for large text. Fields have accessible names and are associated with their error messages. A screen reader announces save results and technical errors without forcing focus to move.

NFR-10 through NFR-12 use selected criteria from [WCAG 2.2](https://www.w3.org/TR/WCAG22/), published by the W3C. Criteria 1.4.4 and 1.4.10 cover zoom and narrow viewports. Criteria 2.1.1, 2.1.2, 2.4.3, 2.4.7, and 2.4.11 cover keyboard use and focus. Criteria 1.4.1, 1.4.3, 3.3.1, 3.3.2, 4.1.2, and 4.1.3 cover text and messages. Acceptance checks apply the listed requirements to the main MVP screens.

**NFR-13. Demo usability.** At least two of three first-time visitors complete all three tasks independently. As the requester, they find the assignee's name on an open request and read the resolution of a completed request. They then identify which request is waiting for their reply. As an IT team member, they find an active request and determine who needs to act next. Participants can use the written tasks and in-app guidance. The moderator gives no verbal instructions on which steps to take.

## 6. Diagnostics and Reproducibility

**NFR-14. Failure diagnostics.** When loading or saving fails, the technical details contain the time, operation, result type, and an attempt identifier that links related events. If multiple components are involved, their records for the same attempt can be matched. The request history records participant actions. The diagnostic format depends on the runtime environment and follows NFR-09.

**NFR-15. Reproducible release verification.** The documentation lets someone build and run the applicable profile with fictional examples from a clean copy of the project. Record the date, version, conditions, and results of the checks below for the release build. Use the published link to verify the flow from creating a request to reading the resolution, then verify the demo reset. Mark any checks that were not run.

## 7. Acceptance Checks

| Check | Requirement | Profile | Procedure and expected result | Related functionality |
| --- | --- | --- | --- | --- |
| QV-01 | NFR-01 | Demo | Run 20 cold-cache visits. The first screen is visible and ready to start the workflow within the P95 target of 3 s | FR-28, FR-29 |
| QV-02 | NFR-02 | Both | Measure each of the three views and each of the three actions under the conditions in section 2. P95 is at most 2 s in each series. Repeat under the specified load in the workspace profile. A pending submission visibly indicates progress | FR-03, FR-04, FR-06, FR-08, FR-09, FR-11, FR-17, FR-26 |
| QV-03 | NFR-03 | Both | Retry creation and a reply after confirmation is lost. Test an old question, a previous assignment, and cancellation during completion. In the workspace, have two IT team members claim the same request at the same time. Retries and competing actions leave one confirmed result. Outdated actions add no changes or history entries | AC-05, AC-13, AC-19, AC-22, AC-23, FC-04, FR-23, FR-24, FR-25, FR-26 |
| QV-04 | NFR-04 | Both | Delay a read response and a save response beyond 10 s. By then, the interface offers a retry and retains the form text. After recovery, obtain the actual result without a duplicate. Separately reproduce a confirmed failure and verify that the interface shows it as an error | AC-21, AC-22, FC-02, FR-06, FR-26, FR-27 |
| QV-05 | NFR-05 | Both | Save a request with a discussion and resolution and a separate request with an assignee. In the demo, reload within the same session. In the workspace, sign out, restart the test environment normally, and sign back in. Compare the request numbers, statuses, assignments, text, and history | AC-16, AC-21, FR-06, FR-09, FR-23, FR-30 |
| QV-06 | NFR-06 | Workspace | A requester, another employee, and IT team members verify the permissions matrix through the list, a direct link, and the available actions. When access is denied, the system reveals no data the participant is unauthorized to read. The history and status stay as they were | AC-03, AC-04, AC-18, FR-01, FR-02, FR-16 |
| QV-07 | NFR-07 | Demo | Two visitors make different changes to the same example. Compare their sessions before and after resetting the first one. An action started before reset and completed afterward leaves the restored examples as they were. If the workspace is connected, its data is also preserved | AC-17, FC-05, FR-30, FR-31 |
| QV-08 | NFR-08 | Published profile | Open the HTTP address and verify the redirect to HTTPS. In the browser, check the certificate and network requests during the main workflow. The page and data use HTTPS, and all resources load securely | FR-06, FR-08, FR-28 |
| QV-09 | NFR-09 | Both | Enter ordinary text containing markup characters. The details display the characters literally without changing the page structure. Inspect demo examples, public files, startup settings, and a test failure's diagnostics for live secrets and real request data | FR-07, FR-09, FR-21, FR-22, FR-28, FR-29 |
| QV-10 | NFR-10 | Both | Complete the main workflow in Chrome, Firefox, and Safari on iOS. Check the lists, details, and form submission at the specified widths and separately at 200% zoom in a desktop browser. All required information and actions are accessible | AC-16, FR-03, FR-05, FR-07, FR-09, FR-29 |
| QV-11 | NFR-11 | Both | Use only the keyboard on a desktop browser to create a request, handle clarification, and cancel a request. In the demo, check role switching and the reset dialog. Focus is visible at each step. Closing a dialog lets the participant continue from the expected control | FR-07, FR-13, FR-14, FR-19, FR-29, FR-31 |
| QV-12 | NFR-12 | Both | Measure contrast for normal and large text and check labels and text statuses. Use a screen reader to read a field with an error, then trigger a successful save and a failed save. The messages are available without moving focus | FR-07, FR-10, FR-21, FR-27 |
| QV-13 | NFR-13 | Demo | Give the tasks to three new participants. Record whether each can find the assignee on an open request and read a completed request's resolution, identify a request waiting for a reply, and identify the next action as an IT team member without verbal guidance. At least two participants complete all three tasks | FR-03, FR-05, FR-09, FR-10, FR-21, FR-29 |
| QV-14 | NFR-14 | Both | Reproduce load and save errors. Use the diagnostics to identify the time, operation, and result, group records by attempt, and verify that the details exclude request content and secrets | FR-06, FR-23, FR-27 |
| QV-15 | NFR-15 | Release profile | Start from a clean project copy and run it using the instructions. Save acceptance results with the measurement conditions. In the published demo, create and complete a request, read the resolution as the requester, and reset the session | AC-16, AC-17, FR-28, FR-29, FR-31 |
