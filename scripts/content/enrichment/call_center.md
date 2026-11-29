## Key points

- Calls start with operators and can escalate to supervisors, then directors.
- Each employee handles at most one call at a time.
- A call records its rank, state and assigned employee.
- Calls wait in a queue when no eligible employee is free.

## What it is

The call-center model connects incoming calls to employees with different ranks. Operators take initial calls, supervisors handle escalations and directors can handle any call. The design assumes valid inputs and does not give VIP calls priority.

## How it works

Dispatch looks for a free employee at the call's rank, then tries higher ranks if needed. An employee's `call` is `None` when free. Taking a call assigns the employee and changes its state to in progress. Escalation frees the current employee and notifies the call center. Completion marks the call complete. If nobody is available, the call joins a queue.

## The picture

The class diagram shows a call routing employees from incoming calls through operators and managers to a director.

## Why it exists

The hierarchy gives each call a route to someone with enough authority, while the queue keeps calls waiting for capacity instead of assigning them to busy employees. The trade-off is a rigid rank path and one-call-per-employee limit. The source leaves queued-call assignment and notifications as methods to complete.

## When to use it

Use this pattern to model support work that has skill levels, escalation and waiting callers. It is an object model for routing and state, not a telephony or distributed-system design.

## A real example

If every operator is busy, a new call tries the supervisors. If they are also busy, it tries the directors, who can handle any call. Only when all three ranks are unavailable does the call enter the queue.

## Read more

- The System Design Primer, Object-oriented design: call center
